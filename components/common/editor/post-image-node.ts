import Image from '@tiptap/extension-image';
import { mergeAttributes } from '@tiptap/react';

import { ROUTES } from '@/lib/routes';

// 본문에는 만료되는 주소 대신 이미지 id만 저장하고, 보여줄 때 주소로 바꿉니다.
export const PostImageNode = Image.extend({
  addAttributes() {
    return {
      imageId: {
        default: null,
        parseHTML: (element: HTMLElement) => element.getAttribute('data-image-id'),
        renderHTML: ({ imageId }: { imageId: string }) => ({
          'data-image-id': imageId,
          src: ROUTES.image(imageId),
        }),
      },
      alt: { default: '' },
    };
  },
  parseHTML() {
    return [{ tag: 'img[data-image-id]' }];
  },
  renderHTML({ HTMLAttributes }) {
    return ['img', mergeAttributes(HTMLAttributes)];
  },
  // ![](주소) 입력으로 외부 이미지가 들어가지 않게 막습니다.
  addInputRules() {
    return [];
  },
});
