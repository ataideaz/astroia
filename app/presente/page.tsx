import type { Metadata } from "next";
import { Figtree, Lilita_One } from "next/font/google";
import GiftClient from "./gift-client";
import "./gift.css";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Um presente para você",
  description: "Alguém preparou uma surpresa. Toque para abrir.",
  robots: { index: false, follow: false }, referrer: "no-referrer",
  openGraph: { title: "Um presente para você", description: "Alguém preparou uma surpresa. Toque para abrir." },
};
const title = Lilita_One({ variable: "--f-title", subsets: ["latin"], weight: "400" });
const text = Figtree({ variable: "--f-text", subsets: ["latin"] });

export default function PresentePage() {
  return <div className={`${title.variable} ${text.variable}`} id="gift"><GiftClient /></div>;
}
