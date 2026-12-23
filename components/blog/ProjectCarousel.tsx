'use client';

import { useEffect, useRef, useState, type PointerEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AppWindow } from 'lucide-react';

import { ROUTES } from '@/lib/routes';

import type { Work } from './queries';

const AUTO_TURN_MS = 2500;
const WHEEL_WAIT_MS = 350;
const DRAG_DISTANCE = 40;
const OFFSETS = [0, 241, 393, 520];

export function ProjectCarousel({ works }: { works: Work[] }) {
  const [turn, setTurn] = useState(0);
  const isHeldRef = useRef(false);
  const dragStartRef = useRef<number | null>(null);
  const hasDraggedRef = useRef(false);
  const carouselRef = useRef<HTMLDivElement>(null);
  const count = works.length;

  useEffect(() => {
    const element = carouselRef.current;
    if (!element || count < 2) return;
    let lastWheelAt = 0;
    const handleWheel = (event: WheelEvent) => {
      event.preventDefault();
      const delta = Math.abs(event.deltaY) > Math.abs(event.deltaX) ? event.deltaY : event.deltaX;
      if (Math.abs(delta) < 4 || Date.now() - lastWheelAt < WHEEL_WAIT_MS) return;
      lastWheelAt = Date.now();
      setTurn((prev) => prev + (delta > 0 ? 1 : -1));
    };
    element.addEventListener('wheel', handleWheel, { passive: false });
    const isMotionReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = setInterval(() => {
      if (!isHeldRef.current && !isMotionReduced) setTurn((prev) => prev + 1);
    }, AUTO_TURN_MS);
    return () => {
      element.removeEventListener('wheel', handleWheel);
      clearInterval(timer);
    };
  }, [count]);

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (dragStartRef.current === null) return;
    const distance = event.clientX - dragStartRef.current;
    dragStartRef.current = null;
    hasDraggedRef.current = Math.abs(distance) > DRAG_DISTANCE;
    if (hasDraggedRef.current && count > 1) setTurn((prev) => prev + (distance < 0 ? 1 : -1));
  };

  if (count === 0) return <p className="dtb-empty">아직 공개된 작업물이 없어요</p>;

  return (
    <div
      className="dtb-carousel"
      ref={carouselRef}
      onPointerEnter={() => {
        isHeldRef.current = true;
      }}
      onPointerLeave={() => {
        isHeldRef.current = false;
        dragStartRef.current = null;
      }}
      onPointerDown={(event) => {
        dragStartRef.current = event.clientX;
        hasDraggedRef.current = false;
      }}
      onPointerUp={handlePointerUp}
      onFocus={() => {
        isHeldRef.current = true;
      }}
      onBlur={() => {
        isHeldRef.current = false;
      }}
      // 끌어서 넘긴 뒤 손을 뗄 때 글로 이동하지 않게 합니다.
      onClickCapture={(event) => {
        if (hasDraggedRef.current) event.preventDefault();
      }}
    >
      {works.map((work, index) => {
        let position = (((index - turn) % count) + count) % count;
        if (position > count / 2) position -= count;
        const distance = Math.abs(position);
        const isHidden = distance > 2;
        const offset = Math.sign(position) * OFFSETS[Math.min(distance, 3)];
        return (
          <Link
            key={work.id}
            href={ROUTES.post(work.id)}
            draggable={false}
            tabIndex={isHidden ? -1 : 0}
            aria-hidden={isHidden}
            aria-label={work.title}
            className={`dtb-slide dtb-s${Math.min(distance, 2)}`}
            style={{
              transform: `translate(calc(-50% + ${offset}px), -50%)`,
              opacity: isHidden ? 0 : 1,
              pointerEvents: isHidden ? 'none' : 'auto',
            }}
          >
            {work.imageId ? (
              <Image
                src={ROUTES.image(work.imageId)}
                alt=""
                fill
                sizes="288px"
                unoptimized
                draggable={false}
              />
            ) : (
              <AppWindow />
            )}
            {distance === 0 && (
              <b>
                {work.workTypeName} · {work.title}
              </b>
            )}
          </Link>
        );
      })}
    </div>
  );
}
