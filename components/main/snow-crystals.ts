const FULL_TURN = Math.PI * 2;
const ARM_COUNT = 6;
const SPRITE_SIZE = 96;
const ARM_LENGTH = 43;

// 가지 위치와 길이. 결정의 줄기 길이를 1로 본 비율이다.
type Branch = { position: number; length: number };

const CRYSTAL_SHAPES: Branch[][] = [
  [
    { position: 0.4, length: 0.3 },
    { position: 0.7, length: 0.26 },
  ],
  [
    { position: 0.34, length: 0.2 },
    { position: 0.54, length: 0.32 },
    { position: 0.76, length: 0.2 },
  ],
  [{ position: 0.5, length: 0.38 }],
  [{ position: 0.6, length: 0.32 }],
];

// 결정 모양을 미리 한 번만 그려 두고, 내릴 때는 그 그림을 옮기기만 한다.
export function createCrystalSprites(color: string): HTMLCanvasElement[] {
  return CRYSTAL_SHAPES.map((branches) => drawCrystal(branches, color));
}

function drawCrystal(branches: Branch[], color: string) {
  const sprite = document.createElement('canvas');
  sprite.width = SPRITE_SIZE;
  sprite.height = SPRITE_SIZE;
  const context = sprite.getContext('2d');
  if (!context) return sprite;

  context.translate(SPRITE_SIZE / 2, SPRITE_SIZE / 2);
  context.strokeStyle = color;
  context.lineCap = 'round';
  context.lineWidth = 4.5;

  context.beginPath();
  for (let arm = 0; arm < ARM_COUNT; arm += 1) {
    context.moveTo(0, 0);
    context.lineTo(ARM_LENGTH, 0);
    branches.forEach(({ position, length }) => {
      const startX = position * ARM_LENGTH;
      const branchX = startX + length * ARM_LENGTH * Math.cos(FULL_TURN / ARM_COUNT);
      const branchY = length * ARM_LENGTH * Math.sin(FULL_TURN / ARM_COUNT);
      context.moveTo(branchX, -branchY);
      context.lineTo(startX, 0);
      context.lineTo(branchX, branchY);
    });
    context.rotate(FULL_TURN / ARM_COUNT);
  }
  context.stroke();

  return sprite;
}
