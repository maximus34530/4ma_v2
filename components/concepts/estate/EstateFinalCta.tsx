import clsx from "clsx";
import Reveal from "@/components/Reveal";
import ParallaxVideo from "@/components/ParallaxVideo";
import estateHero from "@/public/assets/estate-hero.jpg";

export default function EstateFinalCta({
  cinematic = false,
}: {
  cinematic?: boolean;
}) {
  return (
    <section className={clsx("quote estate-final-cta", cinematic && "estate-final-cta-cinematic")}>
      {cinematic && (
        <>
          <ParallaxVideo
            className="estate-final-cta-img"
            srcBase="/assets/estate-loop"
            poster={estateHero}
            posterAlt="4MA Construction custom estate at night"
            strength={30}
            scale={1.12}
          />
          <div className="estate-final-cta-shade" />
        </>
      )}
      <Reveal className="estate-final-cta-inner">
        <h2>
          Let&apos;s build something
          <br />
          that outlasts you.
        </h2>
        <a className="btn-solid" href="#estate-contact">
          Start your project
        </a>
      </Reveal>
    </section>
  );
}
