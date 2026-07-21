export default function EstateNav() {
  return (
    <nav className="estate-nav">
      <a className="brand" href="#estate-top">
        <span className="brand-mark">
          <span className="brand-gem" />
        </span>
        <span className="brand-name">4MA Construction</span>
      </a>
      <div className="estate-nav-links">
        <a href="#estate-work">Portfolio</a>
        <a href="#estate-services">Services</a>
        <a href="#estate-process">Process</a>
        <a href="#estate-estimate">Estimate</a>
        <a className="estate-nav-cta" href="#estate-contact">
          Start a project
        </a>
      </div>
    </nav>
  );
}
