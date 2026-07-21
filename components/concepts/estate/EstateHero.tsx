import EstateContactForm from "./EstateContactForm";

const STATS = [
  { value: "12+", label: "Years building" },
  { value: "9", label: "Municipal & civic clients" },
  { value: "100%", label: "Design + build in-house" },
];

export default function EstateHero() {
  return (
    <section className="estate-hero" id="estate-top">
      <div className="estate-hero-copy">
        <div className="kicker">
          <span className="kicker-line" />
          McAllen · Edinburg · Rio Grande Valley
        </div>
        <h1>
          From blueprint
          <br />
          to <em>ribbon-cutting.</em>
        </h1>
        <p className="estate-hero-lede">
          Custom homes and commercial builds under one roof. The design-build
          team the cities of McAllen and Edinburg already trust — now
          building the Valley&apos;s finest residences.
        </p>
        <div className="hero-actions">
          <a className="btn-solid" href="#estate-estimate">
            Get an instant estimate →
          </a>
          <a className="link-under" href="#estate-work">
            View our work
          </a>
        </div>
        <div className="estate-stats">
          {STATS.map((s) => (
            <div className="estate-stat" key={s.label}>
              <div className="estate-stat-value">{s.value}</div>
              <div className="estate-stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <EstateContactForm
        title="Start your project"
        lede="Tell us what you're building. We reply within one business day."
        submitLabel="Request my consultation"
      />
    </section>
  );
}
