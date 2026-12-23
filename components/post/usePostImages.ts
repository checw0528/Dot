import { useRef, useState } from 'react';
import type { Editor } from '@tiptap/react';

import { insertImage, replaceImage } from '@/components/common/editor/image-commands';
import { ROUTES } from '@/lib/routes';

import { createDraftForImages } from './actions';
import { getImageIds } from './content';
import { getImageError, MAX_POST_IMAGES } from './image-rules';

import type { ContentNode } from './content';
import type { PostImage } from './types';

export type ImageUpload = {
  key: string;
  file: File;
  replaceId: string | null;
  progress: number;
  error: string | null;
};

type UploadResponse = { ok: true; image: PostImage } | { ok: false; message: string };

const UPLOAD_ERROR = '이미지를 올리지 못했어요. 네트워크를 확인하고 다시 시도해 주세요.';

// fetch는 업로드 진행률을 알 수 없어 XMLHttpRequest를 씁니다.
function uploadImage(
  postId: number,
  { file, replaceId }: ImageUpload,
  onProgress: (progress: number) => void,
) {
  return new Promise<UploadResponse>((resolve) => {
    const request = new XMLHttpRequest();
    const formData = new FormData();
    formData.set('postId', String(postId));
    formData.set('file', file);
    if (replaceId) formData.set('isReplacing', 'true');
    request.upload.onprogress = (event) => {
      if (event.lengthComputable) onProgress(Math.round((event.loaded / event.total) * 100));
    };
    request.onload = () => {
      const response = request.response as UploadResponse | null; // /api/post-images의 응답 형태
      resolve(response ?? { ok: false, message: UPLOAD_ERROR });
    };
    request.onerror = () => resolve({ ok: false, message: UPLOAD_ERROR });
    request.open('POST', ROUTES.postImages);
    request.responseType = 'json';
    request.send(formData);
  });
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
