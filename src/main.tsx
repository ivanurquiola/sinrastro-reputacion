import "./reset.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { ScrollScrub } from "./components/scroll-scrub/scroll-scrub";
import { Contacto, SiteFooter } from "./components/site/contact";
import { Frentes, ScrollBand } from "./components/site/sections";
import { Metodo } from "./components/site/metodo";
import { SiteNav } from "./components/site/site-nav";
import { VaultScrub } from "./components/site/vault";
import { scrollScrubScenes, scrollScrubTheme } from "./scroll-scrub-scenes";

function App() {
  return (
    <div className="sr-site">
      <SiteNav />
      <main>
        <ScrollScrub className="sr-scrub" scenes={scrollScrubScenes} theme={scrollScrubTheme} />
        <ScrollBand />
        <Frentes />
        <Metodo />
        <VaultScrub />
        <Contacto />
      </main>
      <SiteFooter />
    </div>
  );
}

createRoot(document.getElementById("root")!).render(<StrictMode><App /></StrictMode>);
