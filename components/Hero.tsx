import Reveal from "./Reveal";
import Estimator from "./Estimator";
import ParallaxImage from "./ParallaxImage";
import heroImg from "@/public/assets/estate-hero.jpg";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <ParallaxImage
        className="hero-img"
        src={heroImg}
        alt="Luxury Spanish-colonial estate at dusk built by 4MA Construction"
        sizes="100vw"
        priority
        placeholder="blur"
        strength={70}
        scale={1.18}
        offset={["start start", "end start"]}
      />
      <div className="hero-shade" />
      <div className="hero-copy">
        <Reveal>
          <div className="kicker">
            <span className="kicker-line" />
            Design-build · Rio Grande Valley
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <h1>
            Homes worthy
            <br />
            of a <em>lifetime.</em>
          </h1>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="hero-lede">
            From custom estates to commercial landmarks — the Valley&apos;s
            design-build team, from blueprint to ribbon-cutting.
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <div className="hero-actions">
            <a className="btn-solid" href="#e-est">
              Get an instant estimate →
            </a>
            <a className="link-under" href="#e-work">
              View portfolio
            </a>
          </div>
        </Reveal>
      </div>

      <Reveal delay={0.15}>
        <Estimator />
      </Reveal>
    </section>
  );
}
