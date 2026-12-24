'use client';

import { useEffect, useRef } from 'react';

import { createCrystalSprites } from './snow-crystals';

// 결정 크기. 1.2로 바꾸면 20% 커지고, 0.8로 바꾸면 20% 작아진다.
const CRYSTAL_SCALE = 1;
// 결정 하나가 차지하는 넓이(px²). 숫자를 키우면 눈이 적게 내린다.
const AREA_PER_CRYSTAL = 6_000;
// 마우스를 화면 끝에 두었을 때 눈이 옆으로 날리는 빠르기(px/초)
const MAX_WIND = 55;
const EDGE_MARGIN = 30;
const FULL_TURN = Math.PI * 2;

type Crystal = {
  x: number;
  y: number;
  // 0이면 멀리, 1이면 가까이 있는 눈. 가까울수록 크고 빠르고 진하다.
  depth: number;
  spriteIndex: number;
  angle: number;
  spin: number;
  swayPhase: number;
  swaySpeed: number;
};

// 메인 화면 맨 뒤에 내리는 눈. 카드와 글자가 위에 있어서 카드에는 눈이 보이지 않는다.
export function Snowfall() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    const sprites = createCrystalSprites(getComputedStyle(canvas).color);
    let crystals: Crystal[] = [];
    let width = 0;
    let height = 0;
    let wind = 0;
    let targetWind = 0;
    let previousTime = performance.now();
    let frameId = 0;

    const resize = () => {
      const pixelRatio = Math.min(2, window.devicePixelRatio);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * pixelRatio;
      canvas.height = height * pixelRatio;
      context.scale(pixelRatio, pixelRatio);
      crystals = Array.from({ length: Math.round((width * height) / AREA_PER_CRYSTAL) }, () =>
        createCrystal(width, height, sprites.length),
      );
    };

    const draw = (now: number) => {
      // 다른 탭에 다녀와도 눈이 한꺼번에 건너뛰지 않게 한다.
      const seconds = Math.min(0.05, Math.max(0, (now - previousTime) / 1000));
      previousTime = now;
      wind += (targetWind - wind) * Math.min(1, seconds * 2);

      context.clearRect(0, 0, width, height);
      crystals.forEach((crystal) => {
        moveCrystal(crystal, { seconds, now, wind, width, height });
        const sprite = sprites[crystal.spriteIndex];
        if (!sprite) return;

        const size = (9 + crystal.depth * 19) * CRYSTAL_SCALE;
        context.save();
        context.globalAlpha = 0.35 + crystal.depth * 0.4;
        context.translate(crystal.x, crystal.y);
        context.rotate(crystal.angle);
        context.drawImage(sprite, -size / 2, -size / 2, size, size);
        context.restore();
      });

      frameId = requestAnimationFrame(draw);
    };

    const handlePointerMove = (event: PointerEvent) => {
      targetWind = ((event.clientX / window.innerWidth) * 2 - 1) * MAX_WIND;
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    window.addEventListener('pointermove', handlePointerMove);
    frameId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 size-full text-(--point-functional)"
    />
  );
}

function createCrystal(width: number, height: number, spriteCount: number): Crystal {
  return {
    x: Math.random() * width,
    y: Math.random() * height,
    // 작은 눈이 더 많이 나오게 한다.
    depth: Math.random() ** 1.6,
    spriteIndex: Math.floor(Math.random() * spriteCount),
    angle: Math.random() * FULL_TURN,
    spin: (Math.random() - 0.5) * 1.3,
    swayPhase: Math.random() * FULL_TURN,
    swaySpeed: 0.6 + Math.random() * 0.9,
  };
}

type SnowFrame = { seconds: number; now: number; wind: number; width: number; height: number };

function moveCrystal(crystal: Crystal, { seconds, now, wind, width, height }: SnowFrame) {
  const sway = Math.sin((now / 1000) * crystal.swaySpeed + crystal.swayPhase) * 16;
  crystal.x += (sway + wind * (0.4 + crystal.depth)) * seconds;
  crystal.y += (24 + crystal.depth * 56) * seconds;
  crystal.angle += crystal.spin * seconds;

  if (crystal.y > height + EDGE_MARGIN) {
    crystal.y = -EDGE_MARGIN;
    crystal.x = Math.random() * width;
  }
  if (crystal.x < -EDGE_MARGIN) crystal.x = width + EDGE_MARGIN;
  if (crystal.x > width + EDGE_MARGIN) crystal.x = -EDGE_MARGIN;
}
