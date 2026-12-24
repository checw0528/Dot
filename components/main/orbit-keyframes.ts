// 카드가 도는 궤도 계산. 위치(phase)는 0 이상 1 미만이고, 0이 맨 앞 가운데다.
// phase가 커지면 앞 → 왼쪽 → 뒤 → 오른쪽 순서(시계방향)로 움직인다.

type OrbitStop = {
  x: number; // 가운데에서 떨어진 거리(px)
  y: number; // 위에서부터 카드 중심까지의 거리(px)
  width: number;
  height: number;
};

const FRONT_WIDTH = 368;
const FRONT_HEIGHT = 412;
const KEYFRAME_COUNT = 72;

// 카드 안쪽(테두리 제외) 크기. OrbitCard의 제목 칸, 사진 칸 클래스와 같은 값이다.
const TITLE_HEIGHT = 45;
const PHOTO_HEIGHT = 365;
const MIN_TEXT_SCALE = 0.75; // 카드가 작아져도 글자는 이 비율보다 작아지지 않는다

// 시안에 있는 카드 여섯 자리
const ORBIT_STOPS: OrbitStop[] = [
  { x: 0, y: 282, width: 368, height: 412 }, // 앞 (가운데)
  { x: -391, y: 294, width: 190, height: 251 }, // 왼쪽 앞
  { x: -334, y: 119, width: 133, height: 174 }, // 왼쪽 뒤
  { x: 0, y: 86, width: 136, height: 168 }, // 뒤
  { x: 334, y: 119, width: 133, height: 166 }, // 오른쪽 뒤
  { x: 391, y: 294, width: 190, height: 238 }, // 오른쪽 앞
];

const clampRatio = (value: number) => Math.min(1, Math.max(0, value));

// 여섯 자리를 꺾임 없이 부드럽게 잇는다 (Catmull-Rom 곡선).
function getSmoothValue(phase: number, key: keyof OrbitStop) {
  const count = ORBIT_STOPS.length;
  const position = phase * count;
  const index = Math.floor(position);
  const t = position - index;
  const [p0, p1, p2, p3] = [-1, 0, 1, 2].map(
    (offset) => ORBIT_STOPS[(index + offset + count) % count][key],
  );

  return (
    p1 + 0.5 * t * (p2 - p0 + t * (2 * p0 - 5 * p1 + 4 * p2 - p3 + t * (3 * (p1 - p2) + p3 - p0)))
  );
}

// 사진이 찌그러지지 않게, 더 많이 줄어든 쪽을 되돌린다.
const getPhotoFix = (scaleX: number, scaleY: number) =>
  `scale(${Math.max(1, scaleY / scaleX).toFixed(4)}, ${Math.max(1, scaleX / scaleY).toFixed(4)})`;

export function getOrbitStyles(phase: number) {
  const distanceFromFront = Math.min(phase, 1 - phase);
  const x = getSmoothValue(phase, 'x').toFixed(2);
  const y = getSmoothValue(phase, 'y').toFixed(2);
  const scaleX = getSmoothValue(phase, 'width') / FRONT_WIDTH;
  const scaleY = getSmoothValue(phase, 'height') / FRONT_HEIGHT;

  // 제목 칸은 카드보다 덜 줄어들고, 사진 칸은 그 아래 남은 자리를 빈틈없이 채운다.
  const textScale = Math.max(MIN_TEXT_SCALE, scaleX);
  const titleScaleY = textScale / scaleY;
  const titleHeight = TITLE_HEIGHT * titleScaleY;
  const photoScaleY = (TITLE_HEIGHT + PHOTO_HEIGHT - titleHeight) / PHOTO_HEIGHT;
  const frontRatio = clampRatio((0.1 - distanceFromFront) / 0.06);

  return {
    position: {
      transform: `translate(${x}px, ${y}px)`,
      zIndex: Math.round(100 * (1 - 2 * distanceFromFront)),
    },
    size: { transform: `scale(${scaleX.toFixed(4)}, ${scaleY.toFixed(4)})` },
    titleBar: { transform: `scaleY(${titleScaleY.toFixed(4)})` },
    titleText: { transform: `scaleX(${(textScale / scaleX).toFixed(4)})` },
    photoArea: {
      transform: `translateY(${(titleHeight - TITLE_HEIGHT).toFixed(2)}px) scaleY(${photoScaleY.toFixed(4)})`,
    },
    photo: { transform: getPhotoFix(scaleX, scaleY * photoScaleY) },
    // 대표 작업물 설명은 맨 앞에 있을 때만 아래에서 올라온다.
    caption: { transform: `translateY(${((1 - frontRatio) * 110).toFixed(2)}%)` },
    emptyText: { opacity: frontRatio },
  };
}

// 카드 안에서 따로 움직이는 부분
export const ORBIT_INNER_PARTS = [
  'size',
  'titleBar',
  'titleText',
  'photoArea',
  'photo',
  'caption',
  'emptyText',
] as const;

export type OrbitInnerPart = (typeof ORBIT_INNER_PARTS)[number];

type OrbitPart = 'position' | OrbitInnerPart;

const frames = Array.from({ length: KEYFRAME_COUNT + 1 }, (_, index) =>
  getOrbitStyles((index % KEYFRAME_COUNT) / KEYFRAME_COUNT),
);

export const getOrbitKeyframes = (part: OrbitPart): Keyframe[] =>
  frames.map((frame) => frame[part]);
