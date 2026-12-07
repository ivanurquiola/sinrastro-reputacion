import { useEffect, useRef, type ElementType, type ReactNode } from "react";

/** Turns on motion styles only after hydration and only if the visitor allows motion.
 *  Without JS (or with reduced motion) every word is simply visible. */
export function useMotionReady() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.documentElement.classList.add("sr-js");
  }, []);
}

/** Marks an element with data-in once it enters the viewport (one shot). */
export function useInView<T extends HTMLElement>(threshold = 0.25) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            el.setAttribute("data-in", "");
            io.disconnect();
          }
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return ref;
}

type Part = readonly [string, boolean?];

/** Headline whose words rise out of a mask, one after another. */
export function RevealTitle({
  as: Tag = "h2",
  parts,
  className,
  id,
}: {
  as?: ElementType;
  parts: readonly Part[];
  className?: string;
  id?: string;
}) {
  const ref = useInView<HTMLHeadingElement>(0.4);
  let i = 0;
  const nodes: ReactNode[] = [];
  parts.forEach(([text, em], pi) => {
    const words = text.split(" ").filter(Boolean);
    const spans = words.map((w, wi) => {
      const idx = i++;
      return [
        <span className="sr-w" key={`${pi}-${wi}`} style={{ ["--i" as string]: idx }}>
          <span>{w}</span>
        </span>,
        " ",
      ];
    });
    nodes.push(em ? <em key={pi}>{spans}</em> : <span key={pi}>{spans}</span>);
  });
  return (
    <Tag className={["sr-reveal", className].filter(Boolean).join(" ")} id={id} ref={ref}>
      {nodes}
    </Tag>
  );
}

/** Muted loop that only plays while on screen; the still is its poster. */
export function LoopVideo({ src, mobileSrc, poster }: { src: string; mobileSrc: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const small = window.matchMedia("(max-width: 860px)").matches;
    let loaded = false;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (!loaded) {
            v.src = small ? mobileSrc : src;
            loaded = true;
          }
          void v.play().catch(() => {});
        } else {
          v.pause();
        }
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [src, mobileSrc]);
  return <video ref={ref} poster={poster} muted loop playsInline preload="none" aria-hidden="true" />;
}
