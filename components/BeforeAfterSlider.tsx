"use client";

import { useCallback, useRef, useState } from "react";
import Image, { type StaticImageData } from "next/image";

export default function BeforeAfterSlider({
  before,
  after,
  beforeAlt,
  afterAlt,
}: {
  before: StaticImageData;
  after: StaticImageData;
  beforeAlt: string;
  afterAlt: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(50);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(100, Math.max(0, pct)));
  }, []);

  return (
    <div
      ref={ref}
      className="before-after"
      role="slider"
      tabIndex={0}
      aria-label="Before and after comparison"
      aria-valuenow={Math.round(pos)}
      aria-valuemin={0}
      aria-valuemax={100}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        updateFromClientX(e.clientX);
      }}
      onPointerMove={(e) => {
        if (e.buttons !== 1) return;
        updateFromClientX(e.clientX);
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - 4));
        if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + 4));
      }}
    >
      <div className="before-after-frame">
        <Image src={after} alt={afterAlt} fill draggable={false} sizes="(max-width: 1024px) 100vw, 60vw" style={{ objectFit: "cover" }} />
        <div className="before-after-tag before-after-tag-after">After</div>
      </div>
      <div className="before-after-frame before-after-clipped" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image src={before} alt={beforeAlt} fill draggable={false} sizes="(max-width: 1024px) 100vw, 60vw" style={{ objectFit: "cover" }} />
        <div className="before-after-tag before-after-tag-before">Before</div>
      </div>
      <div className="before-after-handle" style={{ left: `${pos}%` }}>
        <div className="before-after-handle-grip" aria-hidden="true">
          ↔
        </div>
      </div>
    </div>
  );
}
