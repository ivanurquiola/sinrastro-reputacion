import { useEffect, useRef } from "react";
import { LoopVideo, RevealTitle } from "./motion";
import "./site.css";

const FRENTES = [
  { n: 1, img: "assets/site/frente-1.jpg", title: "Líderes expuestos", line: "Bajo la mirada de todos los medios." },
  { n: 2, img: "assets/site/frente-2.jpg", title: "Difamación", line: "Una nota repetida se vuelve verdad." },
  { n: 3, img: "assets/site/frente-3.jpg", title: "Guerras mediáticas", line: "Campañas que desploman tu imagen en días." },
  { n: 4, img: "assets/site/frente-4.jpg", title: "Crisis activa", line: "Una crisis no se apaga sola." },
];

/** Four fronts: a gallery strip of lit still lifes (scroll-snap on phones). */
export function Frentes() {
  return (
    <section className="sr-sec sr-frentes" id="frentes" aria-labelledby="frentes-h">
      <p className="sr-eyebrow">[ 01 ] El problema</p>
      <RevealTitle id="frentes-h" className="sr-h2" parts={[["Intervenimos en"], ["cuatro frentes.", true]]} />
      <ul className="sr-strip">
        {FRENTES.map((f) => (
          <li className="sr-frente" key={f.title}>
            <figure>
              <div className="sr-frame">
                <span className="sr-frame-tag" aria-hidden="true">Expediente 0{f.n}</span>
                <LoopVideo
                  poster={f.img}
                  src={`assets/site/frente-${f.n}.mp4`}
                  mobileSrc={`assets/site/frente-${f.n}-m.mp4`}
                />
              </div>
              <figcaption>
                <h3>{f.title}</h3>
                <p>{f.line}</p>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}

const BAND = ["Intervención privada", "Confidencialidad estricta", "Prueba sin exposición", "Resultados en menos de 3 meses"];

/** Two lines that drift endlessly in opposite directions (a seamless CSS
 *  marquee, works in every browser). They only run while on screen. */
export function ScrollBand() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => el.toggleAttribute("data-play", e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const group = (key: string) => (
    <span className="sr-band-group" key={key}>
      {BAND.map((t) => (
        <span className="sr-band-item" key={t}>
          {t}
          <i className="sr-band-sep" />
        </span>
      ))}
    </span>
  );
  return (
    <div className="sr-band" ref={ref} aria-label={BAND.join(". ")} role="note">
      <div className="sr-band-row" aria-hidden="true">
        <div className="sr-band-track">{[group("a"), group("b")]}</div>
      </div>
      <div className="sr-band-row sr-band-row--outline" aria-hidden="true">
        <div className="sr-band-track">{[group("a"), group("b")]}</div>
      </div>
    </div>
  );
}
