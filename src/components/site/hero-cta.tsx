import "./site.css";

/** Hero CTA: hairline capsule whose arrow travels on hover. */
export function HeroCta() {
  return (
    <a className="sr-hero-cta" href="#contacto">
      <span>Solicitar diagnóstico</span>
      <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18">
        <path d="M4 12h15m-6-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    </a>
  );
}
