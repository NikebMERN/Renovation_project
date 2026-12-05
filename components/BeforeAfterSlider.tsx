"use client";

import { useRef, useState } from "react";
import Image from "next/image";

type BeforeAfterSliderProps = {
  beforeSrc: string;
  afterSrc: string;
  beforeAlt: string;
  afterAlt: string;
  width: number;
  height: number;
};

export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeAlt,
  afterAlt,
  width,
  height,
}: BeforeAfterSliderProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const [position, setPosition] = useState(50);
  const [beforeLoaded, setBeforeLoaded] = useState(false);
  const [afterLoaded, setAfterLoaded] = useState(false);

  const setFromClientX = (clientX: number) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, next)));
  };

  return (
    <div
      ref={frameRef}
      role="slider"
      tabIndex={0}
      aria-label="Drag to compare before and after"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(position)}
      aria-valuetext={`${Math.round(position)} percent after`}
      className="relative mx-auto w-full max-h-[55vh] touch-none overflow-hidden rounded-lg bg-charcoal outline-none select-none focus-visible:ring-2 focus-visible:ring-gold"
      style={{
        aspectRatio: `${width} / ${height}`,
        width: `min(100%, calc(55vh * ${width} / ${height}))`,
      }}
      onDragStart={(event) => event.preventDefault()}
      onPointerDown={(event) => {
        dragging.current = true;
        event.currentTarget.setPointerCapture(event.pointerId);
        setFromClientX(event.clientX);
      }}
      onPointerMove={(event) => {
        if (dragging.current) setFromClientX(event.clientX);
      }}
      onPointerUp={() => {
        dragging.current = false;
      }}
      onPointerCancel={() => {
        dragging.current = false;
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          setPosition((value) => Math.max(0, value - 5));
        }
        if (event.key === "ArrowRight") {
          event.preventDefault();
          setPosition((value) => Math.min(100, value + 5));
        }
      }}
    >
      {!beforeLoaded || !afterLoaded ? (
        <div className="absolute inset-0 animate-pulse bg-white/5" />
      ) : null}

      <Image
        src={afterSrc}
        alt={afterAlt}
        fill
        sizes="(max-width: 768px) 100vw, 720px"
        draggable={false}
        className={`pointer-events-none object-cover transition-opacity ${afterLoaded ? "opacity-100" : "opacity-0"}`}
        onLoad={() => setAfterLoaded(true)}
      />

      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <Image
          src={beforeSrc}
          alt={beforeAlt}
          fill
          sizes="(max-width: 768px) 100vw, 720px"
          draggable={false}
          className={`pointer-events-none object-cover transition-opacity ${beforeLoaded ? "opacity-100" : "opacity-0"}`}
          onLoad={() => setBeforeLoaded(true)}
        />
      </div>

      <div
        className="pointer-events-none absolute inset-y-0 w-0.5 bg-gold"
        style={{ left: `${position}%` }}
      >
        <span className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gold-gradient text-xs font-semibold text-charcoal shadow-lg">
          ↔
        </span>
      </div>

      <span className="pointer-events-none absolute top-3 left-3 rounded bg-charcoal/80 px-2 py-1 text-xs font-medium tracking-wide text-white">
        Before
      </span>
      <span className="pointer-events-none absolute top-3 right-3 rounded bg-charcoal/80 px-2 py-1 text-xs font-medium tracking-wide text-white">
        After
      </span>
    </div>
  );
}
