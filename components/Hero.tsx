import Image from "next/image";
import Reveal from "./Reveal";
import Estimator from "./Estimator";
import heroImg from "@/public/assets/estate-hero.jpg";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <Image
        className="hero-img"
        src={heroImg}
        alt="Luxury Spanish-colonial estate at dusk built by 4MA Construction"
        placeholder="blur"
        priority
        fill
        sizes="100vw"
      />
      <div className="hero-shade" />
      <Reveal className="hero-copy">
        <div className="kicker">
          <span className="kicker-line" />
          Design-build · Rio Grande Valley
        </div>
        <h1>
          Homes worthy
          <br />
          of a <em>lifetime.</em>
        </h1>
        <p className="hero-lede">
          From custom estates to commercial landmarks — the Valley&apos;s
          design-build team, from blueprint to ribbon-cutting.
        </p>
        <div className="hero-actions">
          <a className="btn-solid" href="#e-est">
            Get an instant estimate →
          </a>
          <a className="link-under" href="#e-work">
            View portfolio
          </a>
        </div>
      </Reveal>

      <Reveal>
        <Estimator />
      </Reveal>
    </section>
  );
}
