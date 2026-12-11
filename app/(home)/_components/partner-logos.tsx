import Image from "next/image";
import type { CSSProperties } from "react";
import { Localized } from "./localized";

// Logos live in public/partners/. w/h are the file's real pixel dimensions so
// next/image keeps the aspect ratio; size is the on-page height in px for that
// logo only (omit it to use the 46px default in mobile-polish.css), and
// restOpacity lowers the grayscale weight of a dark filled mark.
type Partner = {
  label: string;
  file: string;
  w: number;
  h: number;
  size?: number;
  restOpacity?: number;
};

const partners: Partner[] = [
  { label: "Alex Agricultural Supplies", file: "alex-agricultural-supplies.png", w: 213, h: 176, size: 52 },
  { label: "Askar For General Contracting", file: "askar-general-contracting.png", w: 226, h: 176, size: 46 },
  { label: "طه للأدوات الصحية", file: "taha-sanitary-ware.png", w: 352, h: 176, size: 42 },
  { label: "Armor IT Solutions", file: "armor-it-solutions.png", w: 120, h: 176, size: 60 },
  { label: "عبق نضير للعطور", file: "abq-nadeer-perfumes.png", w: 267, h: 176, restOpacity: 0.5 },
];

export function PartnerLogos({ language = "ar" }: { language?: "ar" | "en" | "fr" | "it" | "de" }) {
  const headings = { ar: "شركاء النجاح", en: "Our partners", fr: "Nos partenaires", it: "I nostri partner", de: "Unsere Partner" };
  return (
    <Localized><section className="trust-strip page-width" aria-label={headings[language]}>
      <span className="section-index">RED / TRUST</span>
      <div><h2>{headings[language]}</h2><p>مساحة مخصصة لشعارات الشركات التي تثق في REDERP.</p></div>
      <div className="trust-marquee" aria-label={headings[language]}>
        <div className="trust-marquee-track">{[0, 1].map((copy) => <div className="trust-slots" key={copy} aria-hidden={copy === 1 ? true : undefined}>{partners.map((partner) => <span className="trust-slot" key={partner.file} title={partner.label}><Image src={`/partners/${partner.file}`} alt={partner.label} width={partner.w} height={partner.h} style={{ height: partner.size ? `${partner.size}px` : undefined, "--logo-rest-opacity": partner.restOpacity } as CSSProperties} /></span>)}</div>)}</div>
      </div>
    </section></Localized>
  );
}
