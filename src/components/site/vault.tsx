import { useEffect, useRef } from "react";

import { RevealTitle } from "./motion";
import "./site.css";

const GARANTIAS = [
  "Prueba sin exposición",
  "Intervenciones privadas",
  "Casos de alto riesgo reputacional",
  "Resultados en menos de 3 meses",
  "Protocolos de confidencialidad estricta",
];

/** Guarantees: as you scroll, the vault door closes and each guarantee locks in.
 *  The video time follows scroll (seeks coalesced in one rAF), never a React state. */
export function VaultScrub() {
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const sec = root.current;
    const v = video.current;
    if (!sec || !v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.matchMedia("(max-width: 860px)").matches;
    const items = Array.from(sec.querySelectorAll<HTMLLIElement>(".sr-checks li"));
    const status = sec.querySelector<HTMLElement>(".sr-vault-status");
    let raf = 0;
    let want = 0;
    let url = "";
    let ready = false;
    const ctrl = new AbortController();

    const apply = () => {
      raf = 0;
      const r = sec.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, span)));
      sec.style.setProperty("--p", p.toFixed(3));
      items.forEach((li, i) => li.toggleAttribute("data-on", p > 0.12 + i * 0.16));
      if (status) {
        const sealed = p > 0.9;
        status.toggleAttribute("data-sealed", sealed);
        status.textContent = sealed ? "Bóveda sellada" : "Bóveda abierta";
      }
      if (ready && v.duration) {
        want = p * (v.duration - 0.05);
        if (!v.seeking && Math.abs(v.currentTime - want) > 0.01) v.currentTime = want;
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };
    v.addEventListener("seeked", () => {
      if (Math.abs(v.currentTime - want) > 0.03) v.currentTime = want;
    });

    if (reduce) {
      apply();
    } else {
      // load the whole clip into memory once it gets close: smooth scrubbing both ways
      const io = new IntersectionObserver(
        async ([e]) => {
          if (!e.isIntersecting || url) return;
          io.disconnect();
          try {
            const res = await fetch(small ? "assets/site/boveda-m.mp4" : "assets/site/boveda.mp4", { signal: ctrl.signal });
            url = URL.createObjectURL(await res.blob());
            v.src = url;
            v.addEventListener("loadeddata", () => { ready = true; apply(); }, { once: true });
          } catch {
            /* keep the poster */
          }
        },
        { rootMargin: "600px 0px" },
      );
      io.observe(sec);
      window.addEventListener("scroll", onScroll, { passive: true });
      apply();
    }
    return () => {
      ctrl.abort();
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
      if (url) URL.revokeObjectURL(url);
    };
  }, []);

  return (
    <section className="sr-sec sr-garantias" id="garantias" aria-labelledby="garantias-h" ref={root}>
      <div className="sr-garantias-pin">
        <div className="sr-garantias-copy">
          <p className="sr-eyebrow">[ 03 ] Nuestras garantías</p>
          <RevealTitle id="garantias-h" parts={[["Y todo queda"], ["bajo llave.", true]]} className="sr-h2" />
          <ul className="sr-checks">
            {GARANTIAS.map((g) => (
              <li key={g}>{g}</li>
            ))}
          </ul>
          <p className="sr-vault-status" aria-live="polite">Bóveda abierta</p>
        </div>
        <div className="sr-vault">
          <video ref={video} poster="assets/site/boveda.jpg" muted playsInline preload="none" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
