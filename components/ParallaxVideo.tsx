"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image, { type StaticImageData } from "next/image";

export default function ParallaxVideo({
  srcBase,
  poster,
  posterAlt,
  className,
  strength = 40,
  scale = 1.15,
  offset = ["start end", "end start"],
}: {
  /** Path without extension — resolves to `${srcBase}.webm` and `${srcBase}.mp4` */
  srcBase: string;
  poster: StaticImageData;
  posterAlt: string;
  className?: string;
  strength?: number;
  scale?: number;
  offset?: ["start start" | "start end", "end start" | "end end"];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset });
  const y = useTransform(scrollYProgress, [0, 1], [-strength, strength]);

  return (
    <div ref={ref} className={className} style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      <motion.div style={{ position: "absolute", inset: 0, y, scale }}>
        <Image
          src={poster}
          alt={posterAlt}
          fill
          sizes="100vw"
          priority
          placeholder="blur"
          style={{ objectFit: "cover" }}
        />
        <video
          className="parallax-video"
          autoPlay
          muted
          loop
          playsInline
          onError={(e) => {
            (e.currentTarget as HTMLVideoElement).style.display = "none";
          }}
        >
          <source src={`${srcBase}.webm`} type="video/webm" />
          <source src={`${srcBase}.mp4`} type="video/mp4" />
        </video>
      </motion.div>
    </div>
  );
}
