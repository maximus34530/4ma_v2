import Reveal from "@/components/Reveal";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import remodelBefore from "@/public/assets/remodel-before.jpg";
import remodelAfter from "@/public/assets/remodel-after.jpg";

export default function BeforeAfterSection() {
  return (
    <section className="estate-before-after">
      <Reveal className="estate-before-after-head">
        <div className="kicker">
          <span className="kicker-line" />
          Remodels, proven
        </div>
        <h2>
          Drag to see the
          <br />
          difference we make.
        </h2>
      </Reveal>
      <Reveal delay={0.1}>
        <BeforeAfterSlider
          before={remodelBefore}
          after={remodelAfter}
          beforeAlt="Home exterior before remodel"
          afterAlt="Same home exterior after remodel and second-story addition"
        />
      </Reveal>
    </section>
  );
}
