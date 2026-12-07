import { LogoMark } from "./logo";
import { useMotionReady } from "./motion";
import "./site.css";

/** Fixed top bar: animated mark + wordmark, and one CTA. */
export function SiteNav() {
  useMotionReady();
  return (
    <header className="sr-nav">
      <a className="sr-brand" href="#inicio" aria-label="Sin rastro, inicio">
        <LogoMark className="sr-logo" />
        <span className="sr-mark">
          <span>sin</span>
          <span>ras</span>
          <span>tro</span>
        </span>
      </a>
      <a className="sr-nav-cta" href="#contacto">
        Solicitar diagnóstico
      </a>
    </header>
  );
}
