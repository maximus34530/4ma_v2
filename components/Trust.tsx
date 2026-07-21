const NAMES = [
  "City of McAllen",
  "City of Edinburg",
  "McAllen–Hidalgo Bridge",
  "DTC Church",
  "Aguilar's Meat Market",
];

export default function Trust() {
  return (
    <section className="trust">
      <div className="trust-label">Trusted by the Valley&apos;s institutions</div>
      <div className="trust-names">
        {NAMES.map((n) => (
          <div key={n}>{n}</div>
        ))}
      </div>
    </section>
  );
}
