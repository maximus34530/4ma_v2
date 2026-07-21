"use client";

import { useState } from "react";
import clsx from "clsx";
import { useMotionValueEvent, useScroll } from "framer-motion";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 40);
  });

  return (
    <nav className={clsx("nav", scrolled && "is-scrolled")}>
      <a className="brand" href="#top">
        <span className="brand-mark">
          <span className="brand-gem" />
        </span>
        <span className="brand-name">4MA Construction</span>
      </a>
      <div className="nav-links">
        <a href="#e-work">Portfolio</a>
        <a href="#e-est">Estimate</a>
        <a href="#e-process">Process</a>
        <a className="nav-cta" href="#inq-E">
          Get in touch
        </a>
      </div>
    </nav>
  );
}
