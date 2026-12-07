import { useEffect, useRef } from "react";

import { RevealTitle } from "./motion";
import "./site.css";

const PASOS = [
  { when: "Antes", title: "Diagnóstico confidencial", line: "Vemos lo que el mundo ve cuando busca tu nombre.", state: "Expuesto" },
  { when: "Antes", title: "Eliminación de resultados", line: "Retiramos lo falso y lo difamatorio.", state: "En revisión" },
  { when: "Durante", title: "Gestión de crisis activa", line: "Contenemos la narrativa mientras ocurre.", state: "En intervención" },
  { when: "Después", title: "Contención y blindaje", line: "Lo primero que vean será tu verdadera trayectoria.", state: "Sellado" },
];

/** Method, as one pinned scene: scrolling turns a torn press clipping into a
 *  sealed dossier (video time = scroll), and each step lights up in sync.
 *  On desktop the stage tilts toward the cursor and a light follows it.
 *  Everything is written to CSS variables / attributes from one rAF, never React state. */
export function Metodo() {
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sec = root.current;
    const v = video.current;
    const st = stage.current;
    if (!sec || !v || !st) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.matchMedia("(max-width: 860px)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const steps = Array.from(sec.querySelectorAll<HTMLElement>("[data-step]"));
    const stateEl = sec.querySelector<HTMLElement>(".sr-m-state");
    const countEl = sec.querySelector<HTMLElement>(".sr-m-count");
    let raf = 0;
    let want = 0;
    let cur = 0;
    let ready = false;
    let url = "";
    let active = -1;
    // pointer: target and eased values
    let tx = 0, ty = 0, cx = 0, cy = 0, mx = 50, my = 40, hover = false;
    const ctrl = new AbortController();

    const progress = () => {
      const r = sec.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      return Math.min(1, Math.max(0, -r.top / Math.max(1, span)));
    };

    const frame = () => {
      raf = 0;
      let more = false;
      const p = progress();
      sec.style.setProperty("--p", p.toFixed(4));
      const idx = Math.min(PASOS.length - 1, Math.floor(p * PASOS.length * 0.999));
      if (idx !== active) {
        active = idx;
        steps.forEach((s, i) => {
          s.toggleAttribute("data-active", i === idx);
          s.toggleAttribute("data-done", i < idx);
        });
        if (stateEl) stateEl.textContent = PASOS[idx].state;
        if (countEl) countEl.textContent = `0${idx + 1}`;
        sec.dataset.step = String(idx);
      }
      if (ready && v.duration) {
        // hold the first and last frames a little so each end reads clearly
        const t = Math.min(1, Math.max(0, (p - 0.04) / 0.9));
        want = t * (v.duration - 0.05);
        // eased follow: the film glides to the scroll position instead of jumping
        cur += (want - cur) * (small ? 0.22 : 0.3);
        if (Math.abs(want - cur) < 0.004) cur = want;
        if (!v.seeking && Math.abs(v.currentTime - cur) > (small ? 0.03 : 0.012)) v.currentTime = cur;
        if (cur !== want) more = true;
      }
      if (fine) {
        cx += (tx - cx) * 0.08;
        cy += (ty - cy) * 0.08;
        st.style.setProperty("--rx", (cy * -5).toFixed(2) + "deg");
        st.style.setProperty("--ry", (cx * 7).toFixed(2) + "deg");
        st.style.setProperty("--mx", mx.toFixed(1) + "%");
        st.style.setProperty("--my", my.toFixed(1) + "%");
        if (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) more = true;
      }
      if (more) raf = requestAnimationFrame(frame);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };

    v.addEventListener("seeked", () => {
      if (Math.abs(v.currentTime - cur) > 0.03) v.currentTime = cur;
    });

    const onMove = (e: PointerEvent) => {
      const r = st.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      tx = x - 0.5;
      ty = y - 0.5;
      mx = x * 100;
      my = y * 100;
      if (!hover) { hover = true; st.setAttribute("data-hover", ""); }
      kick();
    };
    const onLeave = () => {
      tx = 0; ty = 0; hover = false;
      st.removeAttribute("data-hover");
      kick();
    };

    // click a step: glide to that part of the story
    const onStep = (e: Event) => {
      const i = Number((e.currentTarget as HTMLElement).dataset.step);
      const span = sec.offsetHeight - window.innerHeight;
      const top = sec.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top + span * ((i + 0.5) / PASOS.length), behavior: "smooth" });
    };
    steps.forEach((s) => s.addEventListener("click", onStep));

    const io = new IntersectionObserver(
      async ([e]) => {
        if (!e.isIntersecting || url) return;
        io.disconnect();
        try {
          const res = await fetch(small ? "assets/site/metodo-m.mp4" : "assets/site/metodo.mp4", { signal: ctrl.signal });
          url = URL.createObjectURL(await res.blob());
          v.src = url;
          v.addEventListener("loadeddata", () => { ready = true; kick(); }, { once: true });
        } catch {
          /* keep the poster */
        }
      },
      { rootMargin: "700px 0px" },
    );
    if (!reduce) io.observe(sec);
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick);
    if (fine && !reduce) {
      st.addEventListener("pointermove", onMove);
      st.addEventListener("pointerleave", onLeave);
    }
    kick();
    return () => {
      ctrl.abort();
      io.disconnect();
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", kick);
      st.removeEventListener("pointermove", onMove);
      st.removeEventListener("pointerleave", onLeave);
      steps.forEach((s) => s.removeEventListener("click", onStep));
      if (raf) cancelAnimationFrame(raf);
      if (url) URL.revokeObjectURL(url);
    };
  }, []);

  return (
    <section className="sr-metodo2" id="metodo" aria-labelledby="metodo-h" ref={root}>
      <div className="sr-m-pin">
        <div className="sr-m-copy">
          <p className="sr-eyebrow">[ 02 ] La respuesta</p>
          <RevealTitle id="metodo-h" className="sr-h2" parts={[["Antes, durante"], ["y después.", true]]} />
          <ol className="sr-m-steps">
            {PASOS.map((s, i) => (
              <li key={s.title}>
                <button type="button" className="sr-m-step" data-step={i}>
                  <span className="sr-m-n">{`0${i + 1}`}</span>
                  <span className="sr-m-body">
                    <span className="sr-m-when">{s.when}</span>
                    <span className="sr-m-title">{s.title}</span>
                    <span className="sr-m-line">{s.line}</span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
          <div className="sr-m-mob">
            <div className="sr-m-segs">
              {PASOS.map((s, i) => (
                <button type="button" key={s.title} data-step={i} className="sr-m-seg" style={{ ["--i" as string]: i }} aria-label={s.title}>
                  <span className="sr-m-seg-n">{`0${i + 1}`}</span>
                  <span className="sr-m-seg-bar"><i /></span>
                </button>
              ))}
            </div>
            <div className="sr-m-cards" aria-live="polite">
              {PASOS.map((s, i) => (
                <div className="sr-m-mcard" key={s.title} data-card={i}>
                  <span className="sr-m-when">{s.when}</span>
                  <span className="sr-m-title">{s.title}</span>
                  <span className="sr-m-mline">{s.line}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="sr-m-stage" ref={stage}>
          <div className="sr-m-card">
            <video ref={video} muted playsInline preload="none" poster="assets/site/metodo.jpg" aria-hidden="true" />
            <span className="sr-m-light" aria-hidden="true" />
            <span className="sr-m-corner sr-m-corner--tl" aria-hidden="true" />
            <span className="sr-m-corner sr-m-corner--br" aria-hidden="true" />
            <div className="sr-m-hud" aria-hidden="true">
              <span>Expediente</span>
              <span className="sr-m-state">Expuesto</span>
            </div>
            <span className="sr-m-count" aria-hidden="true">01</span>
          </div>
        </div>
      </div>
    </section>
  );
}
