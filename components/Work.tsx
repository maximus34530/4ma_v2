import Image from "next/image";
import clsx from "clsx";
import Reveal from "./Reveal";
import estateHero from "@/public/assets/estate-hero.jpg";
import customHome from "@/public/assets/custom-home.jpg";
import commercial from "@/public/assets/commercial.jpg";
import framing from "@/public/assets/framing.jpg";

const PROJECTS = [
  {
    img: estateHero,
    alt: "Spanish-colonial estate at dusk",
    title: "Spanish Colonial Estate",
    meta: "Residential · Edinburg",
    span: "span-tall",
  },
  {
    img: customHome,
    alt: "Custom home built by 4MA in McAllen",
    title: "Custom Home",
    meta: "Residential · McAllen",
    span: "",
  },
  {
    img: commercial,
    alt: "Two-story commercial office by 4MA",
    title: "Two-Story Office",
    meta: "Commercial · McAllen",
    span: "",
  },
  {
    img: framing,
    alt: "Patio and roof framing jobsite",
    title: "Patio & Roof Framing",
    meta: "Residential · Edinburg",
    span: "span-wide",
  },
] as const;

export default function Work() {
  return (
    <section className="work" id="e-work">
      <Reveal className="work-head">
        <div>
          <div className="kicker">
            <span className="kicker-line" />
            Selected work
          </div>
          <h2>
            Built across
            <br />
            the Valley.
          </h2>
        </div>
        <p className="work-lede">
          Residential estates, commercial builds, and civic projects — one
          accountable team, start to finish.
        </p>
      </Reveal>
      <div className="work-grid">
        {PROJECTS.map((p) => (
          <Reveal key={p.title} className={clsx("work-card", p.span)}>
            <figure style={{ position: "absolute", inset: 0 }}>
              <Image src={p.img} alt={p.alt} fill sizes="(max-width: 1024px) 50vw, 33vw" style={{ objectFit: "cover" }} />
              <figcaption>
                <div className="work-title">{p.title}</div>
                <div className="work-meta">{p.meta}</div>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
