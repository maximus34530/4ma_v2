import Reveal from "./Reveal";

const STEPS = [
  {
    num: "01",
    title: "Consult & Design",
    text: "We listen, then draw. Architecture and engineering in-house.",
  },
  {
    num: "02",
    title: "Estimate & Permit",
    text: "One transparent contract. We handle the city.",
  },
  {
    num: "03",
    title: "Build",
    text: "Our crews, our standards, real-time updates.",
  },
  {
    num: "04",
    title: "Ribbon-cutting",
    text: "Walkthrough, warranty, and the keys.",
  },
];

export default function Process({
  id = "e-process",
  heading = "From concept to ribbon-cutting",
}: {
  id?: string;
  heading?: string;
}) {
  return (
    <section className="process" id={id}>
      <Reveal className="process-head">
        <div className="kicker centered">
          <span className="kicker-line" />
          How it works
        </div>
        <h2>{heading}</h2>
      </Reveal>
      <div className="process-grid">
        {STEPS.map((s, i) => (
          <Reveal className="step" key={s.num} delay={i * 0.08}>
            <div className="step-num">{s.num}</div>
            <div className="step-title">{s.title}</div>
            <p>{s.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
