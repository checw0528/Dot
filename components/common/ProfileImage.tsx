import Image from 'next/image';

type ProfileImageProps = {
  src: string | null;
  sizes: string; // 화면에 보이는 너비. 예: '80px'
};

// 프로필·배경사진. 부모에 relative와 overflow-hidden이 있어야 하고, 사진이 없으면 아무것도 그리지 않는다
export function ProfileImage({ src, sizes }: ProfileImageProps) {
  if (!src) return null;

  return (
    <Image
      src={src}
      alt=""
      fill
      sizes={sizes}
      unoptimized={src.startsWith('blob:')} // 저장 전 미리보기
      className="object-cover"
    />
  );
}
