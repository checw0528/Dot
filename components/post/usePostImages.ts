import { useRef, useState } from 'react';
import type { Editor } from '@tiptap/react';

import { insertImage, replaceImage } from '@/components/common/editor/image-commands';
import { ROUTES } from '@/lib/routes';

import { createDraftForImages } from './actions';
import { getImageIds } from './content';
import { detectImageType, getImageError, MAX_POST_IMAGES } from './image-rules';

import type { ContentNode } from './content';
import type { ActionResult, PostImage } from './types';

export type ImageUpload = {
  key: string;
  file: File;
  replaceId: string | null;
  progress: number;
  error: string | null;
};

type PrepareResponse = ActionResult<{ signedUrl: string; storagePath: string; mimeType: string }>;
type UploadResponse = ActionResult<{ image: PostImage }>;

const UPLOAD_ERROR = '이미지를 올리지 못했어요. 네트워크를 확인하고 다시 시도해 주세요.';

// fetch는 업로드 진행률을 알 수 없어 XMLHttpRequest를 씁니다.
function uploadToSignedUrl(
  signedUrl: string,
  file: File,
  mimeType: string,
  onProgress: (progress: number) => void,
) {
  return new Promise<ActionResult>((resolve) => {
    const request = new XMLHttpRequest();
    request.upload.onprogress = (event) => {
      if (event.lengthComputable) onProgress(Math.round((event.loaded / event.total) * 95));
    };
    request.onload = () => {
      if (request.status >= 200 && request.status < 300) {
        resolve({ ok: true });
      } else if (request.status === 413) {
        resolve({ ok: false, message: '파일 용량이 허용 한도를 초과했어요.' });
      } else {
        resolve({ ok: false, message: UPLOAD_ERROR });
      }
    };
    request.onerror = () => resolve({ ok: false, message: UPLOAD_ERROR });
    request.onabort = request.onerror;
    request.open('PUT', signedUrl);
    request.setRequestHeader('Content-Type', mimeType);
    request.setRequestHeader('x-upsert', 'false');
    request.send(file);
  });
}

async function uploadImage(
  postId: number,
  { file, replaceId }: ImageUpload,
  onProgress: (progress: number) => void,
): Promise<UploadResponse> {
  try {
    const head = new Uint8Array(await file.slice(0, 12).arrayBuffer());
    const detected = detectImageType(head);
    if (!detected) return { ok: false, message: 'jpg, png, webp, gif 형식만 올릴 수 있어요.' };
    const fileError = getImageError({ type: detected.mime, size: file.size });
    if (fileError) return { ok: false, message: fileError };

    const metadata = { postId, fileName: file.name, isReplacing: Boolean(replaceId) };
    const prepare = await fetch(ROUTES.postImages, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...metadata, fileSize: file.size, mimeType: detected.mime }),
    });
    const prepared: PrepareResponse | null = await prepare.json();
    if (!prepared?.ok) return { ok: false, message: prepared?.message ?? UPLOAD_ERROR };
    if (!prepare.ok) return { ok: false, message: UPLOAD_ERROR };

    const { signedUrl, storagePath, mimeType } = prepared;
    const uploaded = await uploadToSignedUrl(signedUrl, file, mimeType, onProgress);
    if (!uploaded.ok) return uploaded;

    const complete = await fetch(ROUTES.postImages, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...metadata, storagePath }),
    });
    const completed: UploadResponse | null = await complete.json();
    if (!completed?.ok) return { ok: false, message: completed?.message ?? UPLOAD_ERROR };
    if (!complete.ok) return { ok: false, message: UPLOAD_ERROR };

    onProgress(100);
    return { ok: true, image: completed.image };
  } catch {
    return { ok: false, message: UPLOAD_ERROR };
  }
}

type UsePostImagesOptions = {
  editor: Editor | null;
  content: ContentNode | null;
  postId: number | null;
  initialImages: PostImage[];
  onDraftCreated: (postId: number) => void;
  onReplaced: (oldId: string, newId: string) => void;
};

export function usePostImages({
  editor,
  content,
  postId,
  initialImages,
  onDraftCreated,
  onReplaced,
}: UsePostImagesOptions) {
  const [imageById, setImageById] = useState(
    () => new Map(initialImages.map((image) => [image.id, image])),
  );
  const [uploads, setUploads] = useState<ImageUpload[]>([]);
  const [notice, setNotice] = useState<string | null>(null);
  const [unsavedIds, setUnsavedIds] = useState<string[]>([]);
  const draftRef = useRef<Promise<number | null> | null>(null);

  const images = getImageIds(content).map(
    (id) => imageById.get(id) ?? { id, name: '이미지', size: 0 },
  );

  // 여러 장을 한꺼번에 올려도 임시저장 글은 하나만 만듭니다.
  const getPostId = async () => {
    if (postId) return postId;
    draftRef.current ??= createDraftForImages()
      .then((result) => {
        if (!result.ok) return null;
        onDraftCreated(result.postId);
        return result.postId;
      })
      .catch(() => null);
    const createdId = await draftRef.current;
    if (!createdId) draftRef.current = null;
    return createdId;
  };

  const patchUpload = (key: string, patch: Partial<ImageUpload>) =>
    setUploads((prev) => prev.map((item) => (item.key === key ? { ...item, ...patch } : item)));

  const startUpload = async (upload: ImageUpload) => {
    const targetId = await getPostId();
    const result: UploadResponse = targetId
      ? await uploadImage(targetId, upload, (progress) => patchUpload(upload.key, { progress }))
      : { ok: false, message: '이미지를 올릴 준비를 하지 못했어요. 로그인 상태를 확인해 주세요.' };
    if (!result.ok) {
      patchUpload(upload.key, { error: result.message });
      return;
    }
    const { image } = result;
    setImageById((prev) => new Map(prev).set(image.id, image));
    setUnsavedIds((prev) => [...prev, image.id]);
    setUploads((prev) => prev.filter((item) => item.key !== upload.key));
    if (!editor || editor.isDestroyed) return;
    // 교체할 이미지를 그사이 본문에서 지웠으면 새 이미지로 넣습니다.
    if (
      upload.replaceId &&
      getImageIds(editor.getJSON() as ContentNode).includes(upload.replaceId)
    ) {
      replaceImage(editor, upload.replaceId, image.id, image.name);
      onReplaced(upload.replaceId, image.id);
    } else {
      insertImage(editor, image.id, image.name);
    }
  };

  // 본문에 고른 순서대로 들어가도록 한 장씩 올립니다.
  const runUploads = async (nextUploads: ImageUpload[]) => {
    for (const upload of nextUploads) await startUpload(upload);
  };

  const addFiles = (files: File[], replaceId: string | null = null) => {
    if (files.length === 0) return;
    const messages = new Set<string>();
    const validFiles = files.filter((file) => {
      const error = getImageError(file);
      if (error) messages.add(`${file.name}: ${error}`);
      return !error;
    });
    const room = MAX_POST_IMAGES - images.length - uploads.length;
    const accepted = replaceId ? validFiles.slice(0, 1) : validFiles.slice(0, Math.max(0, room));
    if (!replaceId && validFiles.length > accepted.length) {
      messages.add(`이미지는 게시글당 최대 ${MAX_POST_IMAGES}장까지 올릴 수 있어요.`);
    }
    setNotice(messages.size > 0 ? [...messages].join('\n') : null);

    const nextUploads = accepted.map((file) => ({
      key: crypto.randomUUID(),
      file,
      replaceId,
      progress: 0,
      error: null,
    }));
    setUploads((prev) => [...prev, ...nextUploads]);
    void runUploads(nextUploads);
  };

  const retryUpload = (upload: ImageUpload) => {
    patchUpload(upload.key, { error: null, progress: 0 });
    void startUpload(upload);
  };

  const cancelUpload = (key: string) =>
    setUploads((prev) => prev.filter((item) => item.key !== key));

  return {
    images,
    uploads,
    notice,
    unsavedIds,
    isUploading: uploads.some((upload) => !upload.error),
    addFiles,
    retryUpload,
    cancelUpload,
    clearUnsaved: () => setUnsavedIds([]),
  };
}
