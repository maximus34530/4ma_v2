import Reveal from "./Reveal";

export default function Quote() {
  return (
    <section className="quote">
      <Reveal className="quote-inner">
        <div className="stars">★★★★★</div>
        <p className="quote-text">
          &quot;They took our vision from a napkin sketch to the finest home
          on the street. Every detail, exactly right.&quot;
        </p>
        <div className="quote-attrib">Residential client · Edinburg, TX</div>
      </Reveal>
    </section>
  );
}
