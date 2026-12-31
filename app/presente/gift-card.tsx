"use client";

import { useEffect, useRef, useState } from "react";
import Owl from "./owl";
import type { Color } from "./gift-data";
import { qrCode } from "./qr";

const svgImage = async (svg: SVGElement) => {
  const copy = svg.cloneNode(true) as SVGElement; copy.setAttribute("width", "400"); copy.setAttribute("height", "424");
  const img = new Image(); img.src = `data:image/svg+xml,${encodeURIComponent(new XMLSerializer().serializeToString(copy))}`; await img.decode(); return img;
};

/** Cartão com QR Code para imprimir. A imagem é montada no aparelho. */
export default function PrintCard({ link, from, to, colors }: { link: string; from: string; to: string; colors: [Color, Color] }) {
  const [src, setSrc] = useState(""), owls = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let live = true;
    void (async () => {
      const W = 1080, H = 1500, cv = document.createElement("canvas"); cv.width = W; cv.height = H;
      const c = cv.getContext("2d"); if (!c) return;
      const style = getComputedStyle(document.getElementById("gift")!), title = style.getPropertyValue("--f-title").trim() || "sans-serif", text = style.getPropertyValue("--f-text").trim() || "sans-serif";
      try { await Promise.all([document.fonts.load(`60px ${title}`), document.fonts.load(`700 40px ${text}`)]); } catch { /* usa a letra do aparelho */ }
      c.fillStyle = "#fff6e6"; c.fillRect(0, 0, W, H);
      c.strokeStyle = "#e42f6b"; c.lineWidth = 14; c.beginPath(); c.roundRect(40, 40, W - 80, H - 80, 60); c.stroke();
      try { const pair = await Promise.all([...owls.current!.querySelectorAll("svg")].map(svgImage)); c.drawImage(pair[0], W / 2 - 235, 90, 250, 265); c.drawImage(pair[1], W / 2 - 15, 90, 250, 265); } catch { /* sem as corujas */ }
      const write = (line: string, y: number, size: number, font: string, color: string) => { c.textAlign = "center"; c.fillStyle = color; let s = size; do { c.font = `${font.replace("SIZE", `${s}px`)}`; s -= 3; } while (c.measureText(line).width > W - 200 && s > 24); c.fillText(line, W / 2, y); };
      write(`${to}, este presente é seu`, 450, 74, `400 SIZE ${title}`, "#3a0a32");
      write("Aponte a câmera do celular e toque no link", 520, 40, `700 SIZE ${text}`, "#6b2a55");
      const grid = qrCode(link), cell = 17, size = grid.length * cell, x0 = (W - size) / 2, y0 = 590;
      c.fillStyle = "#fff"; c.beginPath(); c.roundRect(x0 - 72, y0 - 72 + 40, size + 144, size + 144, 40); c.fill();
      c.fillStyle = "#2b0825"; grid.forEach((row, y) => row.forEach((on, x) => { if (on) c.fillRect(x0 + x * cell, y0 + 40 + y * cell, cell, cell); }));
      write(`Com amor, ${from}`, 1418, 62, `400 SIZE ${title}`, "#b81f56");
      if (live) setSrc(cv.toDataURL("image/png"));
    })().catch(() => { /* o link e o WhatsApp continuam valendo */ });
    return () => { live = false; };
  }, [link, from, to, colors]);
  return (
    <>
      <div aria-hidden="true" hidden ref={owls}><Owl color={colors[0]} mood="love" /><Owl color={colors[1]} mood="happy" /></div>
      {src ? <div className="gf-print"><img alt={`Cartão com QR Code que abre o presente de ${to}`} src={src} /><a className="gf-alt" download={`presente-${to.toLowerCase().replace(/[^a-z0-9]+/g, "-") || "casal"}.png`} href={src}>Baixar para imprimir</a><small>No iPhone, segure o dedo na imagem para salvar.</small></div> : null}
    </>
  );
}
