"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image, { type StaticImageData } from "next/image";

export default function ParallaxImage({
  src,
  alt,
  sizes,
  className,
  strength = 40,
  scale = 1.15,
  priority,
  placeholder,
  offset = ["start end", "end start"],
}: {
  src: StaticImageData;
  alt: string;
  sizes: string;
  className?: string;
  strength?: number;
  scale?: number;
  priority?: boolean;
  placeholder?: "blur";
  offset?: ["start start" | "start end", "end start" | "end end"];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset });
  const y = useTransform(scrollYProgress, [0, 1], [-strength, strength]);

  return (
    <div ref={ref} className={className} style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      <motion.div style={{ position: "absolute", inset: 0, y, scale }}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          placeholder={placeholder}
          style={{ objectFit: "cover" }}
        />
      </motion.div>
    </div>
  );
}
