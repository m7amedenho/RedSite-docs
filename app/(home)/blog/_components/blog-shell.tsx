"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import logo from "@/app/assests/RedTech.svg";
import { blogPath, blogText, blogLanguages, isBlogLanguage } from "@/lib/blog/i18n";
import { GlobalSearch } from "./global-search";
import { FlagIcon } from "../../_components/flag-icons";
import { HelpMenu } from "../../_components/help-menu";
import { policyLinks } from "@/lib/policies";
export function BlogShell({ children }: { children: React.ReactNode }) {
  const path = usePathname().split("/").filter(Boolean);
  const selected = path[1] ?? "";
  const language = isBlogLanguage(selected) ? selected : "ar";
  const slug = isBlogLanguage(path[1] ?? "") ? path[2] : path[1];
  const t = blogText(language);
  const home = language === "ar" ? "/" : `/eg/${language}`;
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLDivElement>(null);
  useEffect(() => {
    setOpen(false);
  }, [language, slug]);
  useEffect(() => {
    if (!open) return;
    function outside(event: PointerEvent) { if (!menu.current?.contains(event.target as Node)) setOpen(false); }
    function escape(event: KeyboardEvent) { if (event.key === "Escape") { setOpen(false); menu.current?.querySelector<HTMLButtonElement>("button")?.focus(); } }
    document.addEventListener("pointerdown", outside, true); document.addEventListener("keydown", escape);
    return () => { document.removeEventListener("pointerdown", outside, true); document.removeEventListener("keydown", escape); };
  }, [open]);
  const names = { ar: "العربية", en: "English", fr: "Français", it: "Italiano", de: "Deutsch" };
  return <div className="blog-shell" lang={language} dir={language === "ar" ? "rtl" : "ltr"}>
    <header className="blog-nav">
      <Link className="blog-brand" href={blogPath(language)}><Image src={logo} alt="Red Technology" width={44} height={44} /><span>{t("مجلة RedERP")}</span></Link>
      <nav aria-label={t("التنقل في المجلة")}><Link className="blog-home-link" href={home}>{t("الرئيسية")}</Link><Link href={blogPath(language)}>{t("المقالات")}</Link><Link href="/docs">{t("دليل المستخدم")}</Link></nav>
      <GlobalSearch language={language} />
      <HelpMenu language={language} />
      <div className="blog-language" ref={menu}>
        <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}><FlagIcon code={language} /><span>{names[language]}</span><span aria-hidden="true">⌄</span></button>
        {open ? <div className="blog-language-options">{blogLanguages.map((locale) => <Link key={locale} href={blogPath(locale, slug)} hrefLang={locale} lang={locale} aria-current={locale === language ? "page" : undefined} onClick={() => setOpen(false)}><FlagIcon code={locale} />{names[locale]}</Link>)}</div> : null}
      </div>
    </header>
    <main>{children}</main>
    <footer className="blog-policy-links blog-page-width"><nav aria-label={["السياسات والدعم", "Policies and support", "Politiques et assistance", "Politiche e assistenza", "Richtlinien und Support"][["ar", "en", "fr", "it", "de"].indexOf(language)]}>{policyLinks.map((link) => <Link key={link.href} href={link.href}>{link.labels[["ar", "en", "fr", "it", "de"].indexOf(language)]}</Link>)}</nav></footer>
    <div className="blog-page-width article-author"><Link href="/team/m7amedenho">محمد حامد · <span dir="ltr">@m7amedenho</span></Link></div>
    <footer className="blog-footer"><div><h2>{t("معرفة تتحول إلى تشغيل أفضل.")}</h2><p>{t("Red Technology — حلول ERP وإدارة الأعمال.")}</p><Link href={`${home}#contact`}>{t("احجز استشارة مجانية")}</Link></div><nav aria-label={t("روابط المجلة")}><Link href={home}>{t("الرئيسية")}</Link><Link href={blogPath(language)}>{t("كل المقالات")}</Link><Link href="/docs">{t("دليل المستخدم")}</Link><Link href={`${home}#pricing`}>{t("الباقات والأسعار")}</Link><a href={`/blog/feed.xml?lang=${language}`}>{t("خلاصة RSS")}</a></nav><small>{t("© 2026 Red Technology. RedERP مبني على ERPNext.")}</small></footer>
  </div>;
}
