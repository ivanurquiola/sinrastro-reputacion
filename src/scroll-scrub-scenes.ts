/**
 * Scene data for the scroll-scrub journey.
 *
 * ONE continuous film (a dossier in the dark whose clippings turn to ash and
 * leave a clean page) cut into three exact back-to-back segments, so every
 * seam is the same pixel on both sides. Each segment carries one chapter.
 * Keep this array a module constant.
 */
import { createElement } from "react";

import type {
  ScrollScrubScene,
  ScrollScrubTheme,
} from "./components/scroll-scrub/scroll-scrub";
import { HeroCta } from "./components/site/hero-cta";

export const scrollScrubTheme: ScrollScrubTheme = {
  accent: "#f2f0ec",
  background: "#0b0b0c",
  ink: "#f2f0ec",
  muted: "#a29e97",
};

export const scrollScrubScenes: ScrollScrubScene[] = [
  {
    id: "inicio",
    label: "Tu nombre",
    kicker: "Gestión de reputación y crisis",
    title: "Tu nombre define el juego.",
    body: "Nosotros tomamos el control. Intervención reputacional privada para líderes expuestos.",
    actions: createElement(HeroCta),
    clip: "assets/world/scene-01.mp4",
    mobileClip: "assets/world/scene-01-mobile.mp4",
    poster: "assets/world/scene-01-poster.jpg",
    mobilePoster: "assets/world/scene-01-mobile-poster.jpg",
    align: "left",
    scroll: 1.6,
  },
  {
    id: "la-nota",
    label: "La nota",
    title: "Una sola nota puede definirlo por ti.",
    body: "Una acusación no necesita ser cierta. Basta con que se repita.",
    clip: "assets/world/scene-02.mp4",
    mobileClip: "assets/world/scene-02-mobile.mp4",
    poster: "assets/world/scene-02-poster.jpg",
    mobilePoster: "assets/world/scene-02-mobile-poster.jpg",
    align: "right",
    scroll: 1.6,
  },
  {
    id: "sin-rastro",
    label: "Sin rastro",
    title: "No se borra sola. Se interviene.",
    body: "Lo que te daña sale. Lo que te representa, entra.",
    clip: "assets/world/scene-03.mp4",
    mobileClip: "assets/world/scene-03-mobile.mp4",
    poster: "assets/world/scene-03-poster.jpg",
    mobilePoster: "assets/world/scene-03-mobile-poster.jpg",
    align: "left",
    scroll: 1.8,
  },
];
