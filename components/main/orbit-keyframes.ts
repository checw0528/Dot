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

export function getOrbitStyles(phase: number) {
  const distanceFromFront = Math.min(phase, 1 - phase);
  const x = getSmoothValue(phase, 'x').toFixed(2);
  const y = getSmoothValue(phase, 'y').toFixed(2);
  const scaleX = (getSmoothValue(phase, 'width') / FRONT_WIDTH).toFixed(4);
  const scaleY = (getSmoothValue(phase, 'height') / FRONT_HEIGHT).toFixed(4);

  return {
    position: {
      transform: `translate(${x}px, ${y}px)`,
      zIndex: Math.round(100 * (1 - 2 * distanceFromFront)),
    },
    size: { transform: `scale(${scaleX}, ${scaleY})` },
    // 앞에 가까울 때는 미리보기, 멀어지면 아이콘과 이름을 보여준다.
    preview: { opacity: clampRatio((0.1 - distanceFromFront) / 0.06) },
    label: { opacity: clampRatio((distanceFromFront - 0.07) / 0.05) },
  };
}

const frames = Array.from({ length: KEYFRAME_COUNT + 1 }, (_, index) =>
  getOrbitStyles((index % KEYFRAME_COUNT) / KEYFRAME_COUNT),
);

export const ORBIT_KEYFRAMES = {
  position: frames.map((frame) => frame.position),
  size: frames.map((frame) => frame.size),
  preview: frames.map((frame) => frame.preview),
  label: frames.map((frame) => frame.label),
};
