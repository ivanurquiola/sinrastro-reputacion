import { useState, type FormEvent } from "react";

import { RevealTitle } from "./motion";
import "./site.css";

type Status = "idle" | "sending" | "sent" | "error" | "invalid";

/** Contact: big closing line + a private form stored server-side. */
export function Contacto() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const email = String(fd.get("email") ?? "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("invalid");
      return;
    }
    const phone = String(fd.get("phone") ?? "").trim();
    const message = String(fd.get("message") ?? "").trim();
    const body = [`Email: ${email}`, phone && `Teléfono: ${phone}`, message].filter(Boolean).join("\n\n");
    window.location.href = `mailto:contacto@sinrastro.mx?subject=${encodeURIComponent("Solicitud de diagnóstico")}&body=${encodeURIComponent(body)}`;
    setStatus("sent");
  }

  return (
    <section className="sr-sec sr-contacto" id="contacto" aria-labelledby="contacto-h">
      <div className="sr-contacto-lead">
        <p className="sr-eyebrow">[ 04 ] Contacto confidencial</p>
        <RevealTitle id="contacto-h" className="sr-h2 sr-h2--xl" parts={[["Recupera el control"], ["de tu nombre.", true]]} />
        <p className="sr-lead">Cuéntanos lo mínimo. Te contactamos en privado.</p>
        <a className="sr-mail" href="mailto:contacto@sinrastro.mx">
          contacto@sinrastro.mx
        </a>
      </div>
      <form className="sr-form" onSubmit={onSubmit} noValidate>
        <label className="sr-field">
          <span>Email</span>
          <input name="email" type="email" autoComplete="email" required aria-invalid={status === "invalid"} />
          {status === "invalid" ? <em className="sr-err">Escribe un email válido.</em> : null}
        </label>
        <label className="sr-field">
          <span>Teléfono (opcional)</span>
          <input name="phone" type="tel" autoComplete="tel" />
        </label>
        <label className="sr-field">
          <span>Mensaje (opcional)</span>
          <textarea name="message" rows={3} />
        </label>
        <button className="sr-submit" type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Enviando…" : "Enviar en privado"}
        </button>
        <p className="sr-status" role="status" aria-live="polite">
          {status === "sent" ? "Se abrió tu correo con el mensaje listo. Solo envíalo." : null}
          {status === "error" ? "No se pudo enviar. Escríbenos a contacto@sinrastro.mx." : null}
        </p>
      </form>
    </section>
  );
}

/** Footer: a giant wordmark whose letters fade out left to right as you arrive,
 *  the trace disappearing. Scroll-linked, purely CSS. */
export function SiteFooter() {
  const letters = "sin rastro".split("");
  return (
    <footer className="sr-footer">
      <p className="sr-bigmark" aria-label="Sin rastro">
        {letters.map((ch, i) => (
          <span aria-hidden="true" key={i} style={{ ["--i" as string]: i }}>
            {ch === " " ? "\u00a0" : ch}
          </span>
        ))}
      </p>
      <div className="sr-foot">
      <span>© 2026 Sin rastro</span>
      <span>Confidencialidad estricta</span>
      <a href="#inicio">Volver arriba</a>
      </div>
    </footer>
  );
}
