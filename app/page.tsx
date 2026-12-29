import type { Metadata } from "next";
import { Figtree, Lilita_One } from "next/font/google";
import CookieConsent from "./cookie-consent";
import LunaClient from "./luna/luna-client";
import { readEnv } from "../lib/runtime-env";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "AstroIA: raspe e descubra o seu 2027 com a Luna",
  description: "Raspe, estoure planetas e veja o que 2027 guarda para o seu signo: amor, dinheiro, carreira e mais. Comece grátis com a coruja Luna.",
};

const title = Lilita_One({ variable: "--f-title", subsets: ["latin"], weight: "400" });
const text = Figtree({ variable: "--f-text", subsets: ["latin"] });

// Página inicial: a experiência da Luna. O mapa astral antigo continua em /mapa.
export default function Home() {
  return (
    <div className={`${title.variable} ${text.variable}`} id="luna">
      <LunaClient />
      <CookieConsent pixelId={readEnv("META_PIXEL_ID")} />
    </div>
  );
}
