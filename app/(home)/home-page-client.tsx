"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { HomeLocale, Localized } from "./_components/localized";
import {
  advantages,
  comparisons,
  connectedProducts,
  copy,
  faqs,
  implementationSteps,
  industries,
  insights,
  languages,
  modules,
  servicePromises,
  v16Features,
  type Language,
} from "./_data/home-data";
import { SiteFooter, SiteHeader } from "./_components/site-chrome";
import {
  ModulesSection,
  Version16Section,
} from "./_components/product-sections";
import {
  AdvantagesSection,
  ConnectedProductsSection,
  ComparisonSection,
  CtaSection,
  FaqSection,
  InsightsSection,
  ImplementationSection,
  IndustriesSection,
  ServicePromiseSection,
} from "./_components/business-sections";
import { PricingSection } from "./_components/pricing-section";
import {
  OperationsSection,
  TrustStrip,
} from "./_components/commercial-sections";
import { LocalTrainingSection } from "./_components/local-training-section";
import RedErpHero from "@/components/ui/hero-01";
import { ApplicationsSection } from "./_components/applications-section";
import { LocalMarketSection } from "./_components/local-market-section";
import type { MarketConfig } from "./_data/markets";

export default function HomePageClient({
  market,
  initialLanguage = "ar",
}: {
  market: MarketConfig;
  initialLanguage?: Language;
}) {
  const router = useRouter();
  const root = useRef<HTMLDivElement>(null);
  const language = initialLanguage;

  const [activeModule, setActiveModule] = useState(0);
  const [activeV16, setActiveV16] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const t = copy.ar;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let disposed = false;
    let animation: { kill: () => void } | undefined;
    const version = root.current?.querySelector(".v16-section");
    const flag = root.current?.querySelector(".local-market-display");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === flag)
            entry.target.classList.toggle("flag-in-view", entry.isIntersecting);
          if (entry.target === version && entry.isIntersecting) {
            observer.unobserve(entry.target);
            void import("gsap").then(({ default: gsap }) => {
              const target = root.current?.querySelector(".v16-outline text");
              if (!disposed && target)
                animation = gsap.to(target, {
                  strokeDashoffset: 0,
                  duration: 2.2,
                  ease: "power2.inOut",
                });
            });
          }
        }
      },
      { threshold: 0.1 },
    );
    if (version) observer.observe(version);
    if (flag) observer.observe(flag);
    return () => {
      disposed = true;
      observer.disconnect();
      animation?.kill();
    };
  }, [language]);

  const selectLanguage = (nextLanguage: Language) => {
    router.push(
      nextLanguage === "ar"
        ? `/${market.code}`
        : `/${market.code}/${nextLanguage}`,
    );
    setMenuOpen(false);
    setLanguageOpen(false);
  };

  return (
    <HomeLocale language={language}>
    <div
      ref={root}
      dir={language === "ar" ? "rtl" : "ltr"}
      lang={language}
      className="red-home"
    >
      <Localized><a className="skip-link" href="#main-content">انتقل إلى المحتوى</a></Localized>
      <SiteHeader
        market={market}
        t={copy[language]}
        language={language}
        languages={languages}
        languageOpen={languageOpen}
        menuOpen={menuOpen}
        onLanguageToggle={() => setLanguageOpen((value) => !value)}
        onLanguageClose={() => setLanguageOpen(false)}
        onLanguageSelect={selectLanguage}
        onMenuToggle={() => setMenuOpen((value) => !value)}
      />
        <>
          <main id="main-content">
            <RedErpHero
              market={market}
              language="ar"
              demo={t.demo}
              explore={t.explore}
              headline={t.hero}
              description={t.sub}
            />
            <TrustStrip />
            <ApplicationsSection />
            <ModulesSection
              t={t}
              language="ar"
              modules={modules}
              activeModule={activeModule}
              onChange={setActiveModule}
            />
            <Version16Section
              features={v16Features}
              activeIndex={activeV16}
              onChange={setActiveV16}
            />
            <IndustriesSection t={t} industries={industries} />
            <ServicePromiseSection promises={servicePromises} />
            <LocalMarketSection market={market} />
            <AdvantagesSection t={t} advantages={advantages} />
            <ConnectedProductsSection products={connectedProducts} />
            <ImplementationSection steps={implementationSteps} />
            <ComparisonSection comparisons={comparisons} />
            <OperationsSection />
            <PricingSection market={market} />
            <LocalTrainingSection market={market} />
            <FaqSection
              faqs={[
                [
                  `هل يدعم RedERP التشغيل في ${market.name}؟`,
                  market.compliance,
                ],
                ...faqs.slice(1),
              ]}
            />
            <InsightsSection insights={insights} />
            <CtaSection t={t} />
          </main>
          <SiteFooter t={t} />
        </>
    </div>
    </HomeLocale>
  );
}
