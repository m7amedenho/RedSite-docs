"use client";
import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { policyLinks } from "@/lib/policies";
type Language = "ar" | "en" | "fr" | "it" | "de";
export function HelpMenu({ language = "ar" }: { language?: Language }) {
  const index = ["ar", "en", "fr", "it", "de"].indexOf(language);
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const id = useId();
  useEffect(() => {
    if (!open) return;
    function outside(event: PointerEvent) { if (!root.current?.contains(event.target as Node)) setOpen(false); }
    function escape(event: KeyboardEvent) { if (event.key === "Escape") { setOpen(false); root.current?.querySelector("button")?.focus(); } }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => { document.removeEventListener("pointerdown", outside); document.removeEventListener("keydown", escape); };
  }, [open]);
  return <div className="red-help-menu" ref={root} onBlur={(event) => { if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}>
    <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>{["مركز المساعدة", "Help center", "Centre d’aide", "Centro assistenza", "Hilfecenter"][index]}<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg></button>
    <div className="red-help-options" id={id} hidden={!open}>{policyLinks.map((link) => <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.labels[index]}</Link>)}</div>
  </div>;
}
