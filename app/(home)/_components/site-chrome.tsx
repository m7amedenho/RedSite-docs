"use client";
import { Localized } from "./localized";
import { HelpMenu } from "./help-menu";
import { useEffect, useRef } from "react";


import Image from "next/image";
import { GlobalSearch } from "../blog/_components/global-search";
import "../blog/blog.css";
import Link from "next/link";
import logo from "../../assests/RedTech.svg";
import { FlagIcon } from "./flag-icons";
import { CountryFlag } from "./local-market-section";
import type { MarketConfig } from "../_data/markets";

type Language = "ar" | "en" | "fr" | "it" | "de";
type NavCopy = {
  nav: string[];
  docs: string;
  blog: string;
  demo: string;
  language: string;
  menu: string;
  close: string;
  footer: string;
};
type LanguageItem = { code: Language; label: string };
function UsageGuideLink() {
  return <Localized><Link href="/docs" className="nav-guide"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v15M12 5C9 3 5 3 2 4v15c3-1 7-1 10 1 3-2 7-2 10-1V4c-3-1-7-1-10 1Z" /></svg><span>دليل الاستخدام</span></Link></Localized>;
}

export function SiteHeader({
  market,
  t,
  language,
  languages,
  languageOpen,
  menuOpen,
  onLanguageToggle,
  onLanguageClose,
  onLanguageSelect,
  onMenuToggle,
  anchors,
}: {
  market: MarketConfig;
  t: NavCopy;
  language: Language;
  languages: LanguageItem[];
  languageOpen: boolean;
  menuOpen: boolean;
  onLanguageToggle: () => void;
  onLanguageClose: () => void;
  onLanguageSelect: (language: Language) => void;
  onMenuToggle: () => void;
  anchors?: { platform?: string; industries?: string; pricing?: string };
}) {
  const languageMenu = useRef<HTMLDivElement>(null);
  const mobileMenu = useRef<HTMLDivElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!menuOpen) return;
    function outside(event: PointerEvent) {
      const target = event.target as Node;
      if (!mobileMenu.current?.contains(target) && !menuButton.current?.contains(target)) onMenuToggle();
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      onMenuToggle();
      menuButton.current?.focus();
    }
    document.addEventListener("pointerdown", outside, true);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside, true);
      document.removeEventListener("keydown", escape);
    };
  }, [menuOpen, onMenuToggle]);
  useEffect(() => {
    if (!languageOpen) return;
    function outside(event: PointerEvent) {
      if (!languageMenu.current?.contains(event.target as Node)) onLanguageClose();
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      event.preventDefault();
      onLanguageClose();
      languageMenu.current?.querySelector<HTMLButtonElement>(".language-trigger")?.focus();
    }
    document.addEventListener("pointerdown", outside, true);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside, true);
      document.removeEventListener("keydown", escape);
    };
  }, [languageOpen, onLanguageClose]);
  const home =
    language === "ar" ? `/${market.code}` : `/${market.code}/${language}`;
  const links = {
    platform: anchors?.platform ?? `${home}#platform`,
    industries: anchors?.industries ?? `${home}#industries`,
    pricing: anchors?.pricing ?? `${home}#pricing`,
  };
  const arabicFlag = <CountryFlag code={market.code} />;
  return (
    <Localized><header className="site-nav">
      <div className="nav-inner page-width">
        <Link href="/" className="brand" aria-label="Red Technology home">
          <Image src={logo} alt="" width={38} height={38} priority />
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          <Link href={links.platform}>{t.nav[0]}</Link>
          <Link href={links.industries}>{t.nav[1]}</Link>
          <Link href={links.pricing}>{t.nav[2]}</Link>
          <Link href="/blog">{t.blog}</Link>
          <HelpMenu language={language} />
        </nav>
        <div className="nav-actions">
          <GlobalSearch marketCode={market.code} language={language} />
          <div ref={languageMenu} className="language-menu" onBlur={(event) => {
            if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) onLanguageClose();
          }}>
            <button
              type="button"
              className="language-trigger"
              aria-haspopup="listbox"
              aria-expanded={languageOpen}
              onClick={onLanguageToggle}
            >
              {language === "ar" ? arabicFlag : <FlagIcon code={language} />}
              <span>
                {languages.find((item) => item.code === language)?.label}
              </span>
              <b aria-hidden="true" />
            </button>
            {languageOpen ? (
              <div
                className="language-popover"
                role="listbox"
                aria-label={t.language}
              >
                {languages.map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    role="option"
                    aria-selected={language === item.code}
                    onClick={() => onLanguageSelect(item.code)}
                  >
                    {item.code === "ar" ? (
                      arabicFlag
                    ) : (
                      <FlagIcon code={item.code} />
                    )}
                    <span>{item.label}</span>
                    <small>{item.code.toUpperCase()}</small>
                  </button>
                ))}
              </div>
            ) : null}
          </div>
          <UsageGuideLink />
          <a className="button button-primary nav-cta" href="#contact">
            {t.demo}
          </a>
          <button
            className="menu-toggle"
            ref={menuButton}
            type="button"
            aria-label={menuOpen ? t.close : t.menu}
            aria-expanded={menuOpen}
            onClick={onMenuToggle}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
      <div ref={mobileMenu} className="mobile-nav-collapse" data-open={menuOpen} inert={!menuOpen}>
        <nav className="mobile-nav page-width" onClick={(event) => { if (menuOpen && (event.target as HTMLElement).closest("a")) onMenuToggle(); }}>
          <Link href={links.platform}>{t.nav[0]}</Link>
          <Link href={links.industries}>{t.nav[1]}</Link>
          <Link href={links.pricing}>{t.nav[2]}</Link>
          <Link href="/blog">{t.blog}</Link>
          <HelpMenu language={language} />
          <div className="mobile-nav-quick"><UsageGuideLink /><Link className="button button-primary" href="#contact">{t.demo}</Link></div>
        </nav>
      </div>
    </header></Localized>
  );
}

export function SiteFooter({ t }: { t: NavCopy }) {
  return (
    <Localized><footer className="site-footer">
      <div className="footer-main page-width">
        <div className="footer-intro">
          <div className="footer-brand">
            <Image src={logo} alt="Red Technology" width={54} height={54} />
            <div>
              <strong>ريد تكنولوجي</strong>
              <span>Red Technology · ERP &amp; Business Solutions</span>
            </div>
          </div>
          <p>
            شريكك التقني لتطوير أعمالك. نقدم RedERP كمنصة متكاملة تربط الإدارة
            المالية والمخزون والمبيعات والتصنيع في دورة تشغيل واحدة.
          </p>
          <Link className="footer-action" href="#contact">
            ابدأ مشروعك مع RedERP<span aria-hidden="true">←</span>
          </Link>
        </div>
        <div className="footer-column">
          <h3>روابط هامة</h3>
          <span className="footer-pending">تعرف علينا</span>
          <span className="footer-pending">قصص النجاح</span>
          <Link href="/blog">المقالات</Link>
          <span className="footer-pending">الوظائف</span>
        </div>
        <div className="footer-column">
          <h3>مركز المساعدة</h3>
          <Link href="/docs">دليل المستخدم</Link>
          <Link href="/privacy-policy">سياسة الخصوصية</Link>
          <Link href="/terms-conditions">الشروط والأحكام</Link>
          <Link href="/sla">اتفاقية مستوى الخدمة</Link>
          <Link href="/support">تذاكر الدعم</Link>
          <Link href="/delete-account-lahza">حذف حساب تطبيق لحظة</Link>
        </div>
        <div className="footer-column">
          <h3>RedERP</h3>
          <Link href="#platform">حلول الأعمال</Link>
          <Link href="/blog/redline-sales-representatives">برنامج المندوبين Redline</Link>
          <Link href="/blog/lahza-app">تطبيق لحظة</Link>
          <Link href="#industries">القطاعات</Link>
          <Link href="#pricing">الأسعار</Link>
          <Link href="#version-16">إصدارات النظام</Link>
          <Link href="/comparisons">مقارنات الأنظمة</Link>
        </div>
        <div className="footer-column footer-contact">
          <h3>اتصل بنا</h3>
          <span>القاهرة، جمهورية مصر العربية</span>
          <a href="tel:+201118480046" dir="ltr">
            +20 111 848 0046
          </a>
          <a href="https://wa.me/201118480046" dir="ltr">
            WhatsApp · +20 111 848 0046
          </a>
          <Link href="#contact">نموذج التواصل</Link>
        </div>
      </div>
      <div className="footer-bottom page-width">
        <Link href="/team/m7amedenho">محمد حامد · <span dir="ltr">@m7amedenho</span><small> — مؤسس RED وعضو فريق التطوير</small></Link>
        <p>RedERP نظام لإدارة موارد الشركات، مبني على ERPNext.</p>
        <span>
          جميع الحقوق محفوظة © {new Date().getFullYear()} Red Technology
        </span>
        <span dir="ltr">Cairo · Egypt</span>
      </div>
    </footer></Localized>
  );
}

