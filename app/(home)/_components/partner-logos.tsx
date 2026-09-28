import { Localized } from "./localized";

export function PartnerLogos({ language = "ar" }: { language?: "ar" | "en" | "fr" | "it" | "de" }) {
  const headings = { ar: "شركاء النجاح", en: "Our partners", fr: "Nos partenaires", it: "I nostri partner", de: "Unsere Partner" };
  return (
    <Localized><section className="trust-strip page-width" aria-label={headings[language]}>
      <span className="section-index">RED / TRUST</span>
      <div><h2>{headings[language]}</h2><p>مساحة مخصصة لشعارات الشركات التي تثق في REDERP.</p></div>
      <div className="trust-marquee" aria-label={headings[language]}>
        <div className="trust-marquee-track">{[0, 1].map((copy) => <div className="trust-slots" key={copy} aria-hidden={copy === 1 ? true : undefined}>{[1, 2, 3, 4, 5].map((number) => <span key={number}>PARTNER {String(number).padStart(2, "0")}</span>)}</div>)}</div>
      </div>
    </section></Localized>
  );
}
