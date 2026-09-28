"use client";

import { Children, cloneElement, createContext, isValidElement, useContext, type ReactNode, type ReactElement } from "react";
import type { Language } from "../_data/home-data";
import { translations } from "../_data/home-translations";
import { markets } from "../_data/markets";
import { blogPath, isBlogLanguage } from "@/lib/blog/i18n";

const LocaleContext = createContext<Language>("ar");
export function useHomeLanguage() { return useContext(LocaleContext); }
export function HomeLocale({ language, children }: { language: Language; children: ReactNode }) {
  return <LocaleContext.Provider value={language}>{children}</LocaleContext.Provider>;
}

export function translate(value: string, language: Language): string {
  if (language === "ar") return value;
  const normalized = value.replace(/\s+/g, " ").trim();
  const entry = translations[normalized];
  const index = ["en", "fr", "it", "de"].indexOf(language);
  if (entry) return `${/^\s/.test(value) ? " " : ""}${entry[index]}${/\s$/.test(value) ? " " : ""}`;
  if (!/[\u0600-\u06ff]/.test(value)) return value;
  const country = Object.values(markets).find((market) => market.name === normalized);
  if (country) return new Intl.DisplayNames([language], { type: "region" }).of(country.code.toUpperCase()) ?? value;
  const discount = normalized.match(/^خصم ([\d٠-٩٫.,]+)٪ — توفير شهرين مقارنة بالدفع الشهري$/);
  if (discount) {
    const amount = discount[1].replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit))).replace(/٫/g, ".");
    return [`${amount}% discount — two months saved versus monthly payment`, `${amount} % de réduction — deux mois économisés par rapport au paiement mensuel`, `${amount}% di sconto — due mesi risparmiati rispetto al pagamento mensile`, `${amount} % Rabatt — zwei Monate gegenüber monatlicher Zahlung gespart`][index];
  }
  const marketQuestion = normalized.match(/^هل يدعم RedERP التشغيل في (.+)؟$/);
  const planDetails = normalized.match(/^تفاصيل الباقة (.+)$/);
  if (planDetails) {
    const name = translate(planDetails[1], language);
    return [`${name} plan details`, `Détails du forfait ${name}`, `Dettagli del piano ${name}`, `Tarifdetails ${name}`][index];
  }
  const localSetup = normalized.match(/^إعداد محلي للشركات في (.+)$/);
  if (marketQuestion || localSetup) {
    const name = translate((marketQuestion ?? localSetup)![1], language);
    return marketQuestion ? [`Does RedERP support operations in ${name}?`, `RedERP prend-il en charge les opérations en ${name} ?`, `RedERP supporta le attività in ${name}?`, `Unterstützt RedERP den Betrieb in ${name}?`][index] : [`Local setup for companies in ${name}`, `Configuration locale pour les entreprises en ${name}`, `Configurazione locale per aziende in ${name}`, `Lokale Einrichtung für Unternehmen in ${name}`][index];
  }
  return value.replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit))).replace(/٫/g, ".").replace(/٬/g, ",").replace(/٪/g, "%");
}

// Translate React text nodes before rendering, not the DOM after hydration.
// All locales therefore share the same sections, features, links and interactions.
export function Localized({ children }: { children: ReactNode }) {
  const language = useContext(LocaleContext);
  if (language === "ar") return children;
  function visit(nodes: ReactNode): ReactNode {
    return Children.map(nodes, (node) => {
      if (typeof node === "string") return translate(node, language);
      if (!isValidElement(node)) return node;
      const element = node as ReactElement<Record<string, unknown>>;
      const props: Record<string, unknown> = {};
      const href = element.props.href;
      if (typeof href === "string" && /^\/blog(?:\/[^/]+)?$/.test(href)) {
        const slug = href.split("/")[2];
        if (!slug || !isBlogLanguage(slug)) props.href = blogPath(language, slug);
      }
      for (const name of ["alt", "title", "aria-label", "placeholder", "text", "explanation"])
        if (typeof element.props[name] === "string") props[name] = translate(element.props[name] as string, language);
      if (element.props.children !== undefined) props.children = visit(element.props.children as ReactNode);
      return cloneElement(element, props);
    });
  }
  return visit(children);
}
