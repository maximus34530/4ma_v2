import Image from "next/image";
import Reveal from "@/components/Reveal";
import customHome from "@/public/assets/custom-home.jpg";
import remodelAddition from "@/public/assets/remodel-addition.jpg";
import commercial from "@/public/assets/commercial.jpg";

const CARDS = [
  {
    img: customHome,
    title: "Custom Homes",
    text: "Ground-up residences — from Spanish-colonial estates to modern ranch. Architecture, engineering, and build in one contract.",
  },
  {
    img: remodelAddition,
    title: "Remodels & Additions",
    text: "Patios, second stories, full renovations. Structural work done right and permitted — the framing you can trust.",
  },
  {
    img: commercial,
    title: "Commercial & Civic",
    text: "Retail, office, and municipal projects delivered on budget and on schedule for cities across the RGV.",
  },
];

export default function WhatWeBuild() {
  return (
    <section className="estate-build" id="estate-services">
      <Reveal className="estate-build-head">
        <div>
          <div className="kicker">
            <span className="kicker-line" />
            What we build
          </div>
          <h2>
            Residential first.
            <br />
            Backed by commercial rigor.
          </h2>
        </div>
        <p className="estate-build-lede">
          The same team that delivers for municipalities builds your home to
          a higher standard — sealed drawings, real timelines, one
          accountable contract.
        </p>
      </Reveal>
      <div className="estate-build-grid">
        {CARDS.map((c) => (
          <Reveal className="estate-build-card" key={c.title}>
            <div className="estate-build-img">
              <Image src={c.img} alt={c.title} fill sizes="(max-width: 1024px) 100vw, 33vw" style={{ objectFit: "cover" }} />
            </div>
            <div className="estate-build-title">{c.title}</div>
            <p className="estate-build-text">{c.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
