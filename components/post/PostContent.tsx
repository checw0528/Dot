import { Fragment, type ReactNode } from 'react';

import { isSafeLink, type ContentMark, type ContentNode } from './content';

// Tiptap JSON을 React 요소로 바꿉니다. HTML 문자열을 쓰지 않아 본문에 스크립트를 넣을 수 없고,
// 서버에서 그려져 검색엔진도 읽을 수 있습니다.
function renderMark(children: ReactNode, mark: ContentMark): ReactNode {
  switch (mark.type) {
    case 'bold':
      return <strong>{children}</strong>;
    case 'italic':
      return <em>{children}</em>;
    case 'strike':
      return <s>{children}</s>;
    case 'underline':
      return <u>{children}</u>;
    case 'code':
      return <code>{children}</code>;
    case 'link':
      return isSafeLink(mark.attrs?.href) ? (
        <a href={mark.attrs.href} target="_blank" rel="noopener noreferrer nofollow">
          {children}
        </a>
      ) : (
        children
      );
    default:
      return children;
  }
}

function renderNode(node: ContentNode): ReactNode {
  const children = node.content?.map((child, index) => (
    // 저장된 본문은 순서가 바뀌지 않고 노드에 id가 없어 순번을 key로 씁니다.
    <Fragment key={index}>{renderNode(child)}</Fragment>
  ));

  switch (node.type) {
    case 'text':
      return (node.marks ?? []).reduce(renderMark, node.text ?? '');
    case 'paragraph':
      return <p>{children ?? <br />}</p>;
    case 'heading':
      return node.attrs?.level === 3 ? <h3>{children}</h3> : <h2>{children}</h2>;
    case 'bulletList':
      return <ul>{children}</ul>;
    case 'orderedList':
      return (
        <ol start={typeof node.attrs?.start === 'number' ? node.attrs.start : 1}>{children}</ol>
      );
    case 'listItem':
      return <li>{children}</li>;
    case 'blockquote':
      return <blockquote>{children}</blockquote>;
    case 'codeBlock':
      return (
        <pre>
          <code>{children}</code>
        </pre>
      );
    case 'hardBreak':
      return <br />;
    case 'horizontalRule':
      return <hr />;
    case 'image':
      return null; // 이미지는 위쪽 슬라이드에서 본문 순서대로 보여줍니다.
    default:
      return <>{children}</>;
  }
}

export function PostContent({ content }: { content: ContentNode | null }) {
  return content ? renderNode(content) : null;
}
