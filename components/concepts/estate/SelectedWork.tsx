import Image from "next/image";
import Reveal from "@/components/Reveal";
import estateHero from "@/public/assets/estate-hero.jpg";
import framing from "@/public/assets/framing.jpg";
import commercial from "@/public/assets/commercial.jpg";

export default function SelectedWork() {
  return (
    <section className="estate-work" id="estate-work">
      <Reveal>
        <div className="kicker">
          <span className="kicker-line" />
          Selected work
        </div>
        <h2>Built across the Valley.</h2>
      </Reveal>
      <div className="estate-work-grid">
        <Reveal className="estate-work-card estate-work-large">
          <Image src={estateHero} alt="Spanish-colonial estate at dusk" fill sizes="(max-width: 1024px) 100vw, 50vw" style={{ objectFit: "cover" }} />
          <div className="estate-work-caption">
            <div className="work-title">Spanish Colonial Estate</div>
            <div className="work-meta">Residential · Edinburg</div>
          </div>
        </Reveal>
        <div className="estate-work-stack">
          <Reveal className="estate-work-card">
            <Image src={framing} alt="Patio and roof framing jobsite" fill sizes="(max-width: 1024px) 100vw, 50vw" style={{ objectFit: "cover" }} />
            <div className="estate-work-caption">
              <div className="work-title">Patio &amp; Roof Framing</div>
              <div className="work-meta">Residential · McAllen</div>
            </div>
          </Reveal>
          <Reveal className="estate-work-card">
            <Image src={commercial} alt="Two-story commercial office" fill sizes="(max-width: 1024px) 100vw, 50vw" style={{ objectFit: "cover" }} />
            <div className="estate-work-caption">
              <div className="work-title">Two-Story Office</div>
              <div className="work-meta">Commercial · McAllen</div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
