import type { Editor } from '@tiptap/react';

type ImagePosition = { pos: number; imageId: string };

function getImagePositions(editor: Editor) {
  const positions: ImagePosition[] = [];
  editor.state.doc.descendants((node, pos) => {
    if (node.type.name === 'image') positions.push({ pos, imageId: node.attrs.imageId });
  });
  return positions;
}

export function insertImage(editor: Editor, imageId: string, alt: string) {
  // 선택한 이미지를 덮어쓰지 않도록 선택 영역 뒤에 넣습니다.
  editor
    .chain()
    .insertContentAt(editor.state.selection.to, [
      { type: 'image', attrs: { imageId, alt } },
      { type: 'paragraph' },
    ])
    .run();
}

export function removeImage(editor: Editor, imageId: string) {
  const transaction = editor.state.tr;
  getImagePositions(editor)
    .filter((image) => image.imageId === imageId)
    .reverse()
    .forEach(({ pos }) => transaction.delete(pos, pos + 1));
  editor.view.dispatch(transaction);
}

export function replaceImage(editor: Editor, oldId: string, imageId: string, alt: string) {
  const transaction = editor.state.tr;
  getImagePositions(editor)
    .filter((image) => image.imageId === oldId)
    .forEach(({ pos }) => transaction.setNodeMarkup(pos, undefined, { imageId, alt }));
  editor.view.dispatch(transaction);
}

// 본문에 놓인 두 이미지의 자리를 바꿉니다.
export function swapImages(editor: Editor, firstId: string, secondId: string) {
  const positions = getImagePositions(editor);
  const first = positions.find((image) => image.imageId === firstId);
  const second = positions.find((image) => image.imageId === secondId);
  if (!first || !second) return;
  const { doc, tr } = editor.state;
  const firstAttrs = doc.nodeAt(first.pos)?.attrs;
  const secondAttrs = doc.nodeAt(second.pos)?.attrs;
  editor.view.dispatch(
    tr.setNodeMarkup(first.pos, undefined, secondAttrs).setNodeMarkup(second.pos, undefined, firstAttrs),
  );
}
