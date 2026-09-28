"use client";
import { HeroWordmark } from "./hero-wordmark";
import { PartnerLogos } from "./partner-logos";
import { useState } from "react";
import Image from "next/image";
import {
  words,
  languageIndex,
  moduleNames,
  moduleDetails,
  industryNames,
  included,
  customFeatures,
  subscriptionFeatures,
  type InternationalLanguage,
} from "../_data/international";
import type { MarketConfig } from "../_data/markets";
import { CurrencySymbol } from "./currency-symbol";
import { CountryFlag } from "./local-market-section";
import { MazePattern } from "./home-visuals";

export function InternationalHome({
  language,
  market,
}: {
  language: InternationalLanguage;
  market: MarketConfig;
}) {
  const index = languageIndex(language);
  const text = (
    key: Exclude<
      keyof typeof words,
      | "trainingNames"
      | "trainingDetails"
      | "demoSteps"
      | "faqQuestions"
      | "faqAnswers"
    >,
  ) => words[key][index];
  const [annual, setAnnual] = useState(false);
  const [active, setActive] = useState(0);
  const country =
    new Intl.DisplayNames([language], { type: "region" }).of(
      market.code.toUpperCase(),
    ) || market.code;
  const number = (value: number) =>
    new Intl.NumberFormat(language, { maximumFractionDigits: 2 }).format(value);
  const symbol = <CurrencySymbol code={market.currency} />;
  const contact = (subject: string) =>
    `https://wa.me/201118480046?text=${encodeURIComponent(`${subject} — RedERP — ${country}`)}`;
  const mailCounts = [1, 1, 3, 8];
  const mailStorage = [1, 1.5, 3, 5];
  const deskCounts = [1, 1, 3, 3];
  const planNames = ["Starter", "Standard", "Advanced", "Professional"];
  return (
    <>
      <main id="main-content">
        <section className="hero red-hero">
          <div className="hero-maze-art" aria-hidden="true">
            <MazePattern />
          </div>
          <HeroWordmark />
          <div className="page-width hero-copy">
            <p className="hero-location">
              RedERP <span /> {country}
            </p>
            <h1>{text("headline")}</h1>
            <p className="hero-description">{text("description")}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#contact">
                {text("demo")}
              </a>
              <a className="button hero-explore" href="#platform">
                {text("explore")}
              </a>
            </div>
          </div>
        </section>
        <PartnerLogos language={language} />
        <section className="intl-section page-width">
          <h2>{text("overview")}</h2>
          <p>{text("overviewText")}</p>
        </section>
        <section className="intl-section page-width" id="platform">
          <h2>{text("features")}</h2>
          <div
            className="intl-tabs"
            role="tablist"
            aria-label={text("features")}
          >
            {moduleNames[index].map((name, i) => (
              <button
                type="button"
                role="tab"
                id={`intl-tab-${i}`}
                aria-selected={active === i}
                aria-controls="intl-module-panel"
                key={name}
                onClick={() => setActive(i)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                    e.preventDefault();
                    const next =
                      (active +
                        (e.key === "ArrowRight" ? 1 : -1) +
                        moduleNames[index].length) %
                      moduleNames[index].length;
                    setActive(next);
                    document.getElementById(`intl-tab-${next}`)?.focus();
                  }
                }}
              >
                {name}
              </button>
            ))}
          </div>
          <div
            id="intl-module-panel"
            role="tabpanel"
            aria-labelledby={`intl-tab-${active}`}
            className="intl-module"
          >
            <h3>{moduleNames[index][active]}</h3>
            <p>{moduleDetails[index][active]}</p>
            {active === 9 ? (
              <a
                href="https://frappe.io/erpnext/open-source-saas-help-desk-software"
                target="_blank"
                rel="noopener noreferrer"
              >
                {text("explore")}
              </a>
            ) : null}
          </div>
        </section>
        <section className="intl-section intl-version">
          <div className="page-width">
            <p>RedERP / Version 16</p>
            <h2>{text("version")}</h2>
            <p>{text("versionText")}</p>
          </div>
        </section>
        <section className="intl-section page-width" id="industries">
          <h2>{text("industries")}</h2>
          <p>{text("industryText")}</p>
          <div className="intl-industries">
            {industryNames[index].map((name) => (
              <span key={name}>{name}</span>
            ))}
          </div>
        </section>
        <section className="intl-section page-width" id="local-market">
          <div className="intl-country">
            <CountryFlag code={market.code} />
            <h2>
              {text("local")} · {country}
            </h2>
          </div>
          <p>{text("localText")}</p>
          <p>
            {market.currency} — {market.authorityMark || country}
          </p>
          <a className="button button-primary" href="#contact">
            {text("consultation")}
          </a>
        </section>
        <section className="intl-section page-width">
          <h2>{text("integrations")}</h2>
          <p>{text("integrationText")}</p>
          <div className="integration-logos">
            {[
              "paymob.png",
              "fawry.png",
              "google-drive.png",
              "telegram.svg",
              "whatsapp.svg",
              "shopify.svg",
              "woocommerce.svg",
              "stripe.svg",
            ].map((file, i) => (
              <div className="integration-logo" key={file}>
                <Image
                  src={`/integrations/${file}`}
                  alt={
                    [
                      "Paymob",
                      "Fawry",
                      "Google Drive",
                      "Telegram",
                      "WhatsApp",
                      "Shopify",
                      "WooCommerce",
                      "Stripe",
                    ][i]
                  }
                  width={120}
                  height={55}
                />
              </div>
            ))}
          </div>
        </section>
        <section className="plans-section" id="pricing">
          <div className="page-width">
            <div className="plans-heading">
              <div>
                <h2>{text("prices")}</h2>
                <p>
                  {country} · {market.currency}
                </p>
              </div>
              <div className="plans-billing">
                <div role="group" aria-label={text("prices")}>
                  <button
                    type="button"
                    aria-pressed={!annual}
                    onClick={() => setAnnual(false)}
                  >
                    {text("monthly")}
                  </button>
                  <button
                    type="button"
                    aria-pressed={annual}
                    onClick={() => setAnnual(true)}
                  >
                    {text("annual")}
                  </button>
                </div>
              </div>
            </div>
            <p className="intl-billing-note">{text("billingNote")}</p>
            <div className="plan-cards plan-cards-enterprise">
              {planNames.map((plan, i) => (
                <article
                  className={`plan-card ${i === 3 ? "plan-professional" : ""}`}
                  key={plan}
                >
                  <header>
                    <span>{plan}</span>
                    <h3>{plan}</h3>
                    <p>
                      {text(
                        ["starter", "standard", "advanced", "professional"][
                          i
                        ] as "starter",
                      )}
                    </p>
                  </header>
                  <div className="plan-amount">
                    <strong>
                      {number(market.annual[i] / (annual ? 12 : 10))}
                    </strong>
                    <span>{symbol}</span>
                  </div>
                  <p className="plan-period">
                    {text("perMonth")}
                    {annual ? ` · ${text("annualBasis")}` : ""}
                  </p>
                  <p className="plan-alternative">
                    {text("renewal")} {number(market.annual[i])} {symbol}{" "}
                    {text("yearly")}
                  </p>
                  <p className="annual-saving">{text("annual")}</p>
                  <a className="plan-select" href={contact(plan)}>
                    {text("choose")}
                  </a>
                  <ul>
                    <li>
                      {deskCounts[i]} {text("desk")}
                    </li>
                    {i === 3 ? <li>5 {text("mobile")}</li> : null}
                    <li>
                      <span>
                        {mailCounts[i]} {text("email")} · {mailStorage[i]}{" "}
                        {text("capacity")}
                        <button
                          type="button"
                          className="plan-help"
                          aria-label={text("emailHelp")}
                        >
                          ?<span role="tooltip">{text("emailHelp")}</span>
                        </button>
                      </span>
                    </li>
                    {included[index].map((feature, f) => (
                      <li
                        className={
                          (f === 6 && i === 0) || (f === 7 && i !== 3)
                            ? "plan-excluded"
                            : ""
                        }
                        key={feature}
                      >
                        <span>
                          {feature}
                          {(f === 6 && i === 0) || (f === 7 && i !== 3) ? (
                            <small>{text("excluded")}</small>
                          ) : null}
                        </span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
              <article className="plan-card plan-enterprise">
                <header>
                  <span>Enterprise</span>
                  <h3>{text("enterprise")}</h3>
                  <p>{text("quoteText")}</p>
                </header>
                <div className="enterprise-quote">{text("quote")}</div>
                <p className="plan-alternative">{text("quoteText")}</p>
                <a
                  className="plan-select"
                  href={contact("Enterprise consultation")}
                >
                  {text("consultation")}
                </a>
                <ul>
                  {customFeatures[index].map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <p className="enterprise-note">{text("standardSetup")}</p>
              </article>
            </div>
            <section className="user-addons">
              <h3>{text("addons")}</h3>
              <div className="addons-grid">
                {(["desk", "mobile"] as const).map((type) => (
                  <article key={type}>
                    <h4>{text(type)}</h4>
                    <p>{text(type === "desk" ? "deskHelp" : "mobileHelp")}</p>
                    <div className="plan-amount">
                      <strong>
                        {number(
                          market.userAddonsAnnual[type] / (annual ? 12 : 10),
                        )}
                      </strong>
                      <span>{symbol}</span>
                    </div>
                    <p className="plan-period">
                      {text("perMonth")}
                      {annual ? ` · ${text("annualBasis")}` : ""}
                    </p>
                    <p>
                      {text("renewal")} {number(market.userAddonsAnnual[type])}{" "}
                      {symbol} {text("yearly")}
                    </p>
                    <a href={contact(`Additional ${type} user`)}>
                      {text("choose")}
                    </a>
                  </article>
                ))}
              </div>
              <p>{text("prorated")}</p>
            </section>
            <div className="plan-conditions">
              <div>
                <h3>{text("conditions")}</h3>
                <ul>
                  {subscriptionFeatures[index].map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3>{text("enterprise")}</h3>
                <p>{text("standardSetup")}</p>
                <p>{text("emailHelp")}</p>
              </div>
            </div>
          </div>
        </section>
        <section className="intl-section page-width">
          <h2>{text("training")}</h2>
          <p>{text("trainingText")}</p>
          <div className="training-list">
            {words.trainingNames[index].map((name, i) => (
              <article key={name}>
                <span>
                  {[2, 5, 10][i]} {text("hours")}
                </span>
                <h3>{name}</h3>
                <strong>
                  {number(market.training[i])} {symbol}
                </strong>
                <p>{words.trainingDetails[index][i]}</p>
              </article>
            ))}
          </div>
          <p className="intl-billing-note">{text("trainingNote")}</p>
        </section>
        <section className="intl-section page-width">
          <h2>{text("security")}</h2>
          <p>{text("securityText")}</p>
        </section>
        <section className="intl-section page-width">
          <h2>{text("demoTitle")}</h2>
          <ol className="intl-demo">
            {words.demoSteps[index].map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <a className="button button-primary" href="#contact">
            {text("demo")}
          </a>
        </section>
        <section className="intl-section page-width">
          <h2>{text("comparison")}</h2>
          <p>{text("arabicArticles")}</p>
          <div className="system-compare">
            {[
              "Odoo",
              "SAP Business One",
              "NetSuite",
              "Zoho One",
              "QuickBooks",
            ].map((system) => (
              <a
                key={system}
                href={`/blog/rederp-vs-${system.toLowerCase().replaceAll(" ", "-")}`}
              >
                RedERP / {system}
              </a>
            ))}
          </div>
        </section>
        <section className="intl-section page-width">
          <h2>{text("faq")}</h2>
          {words.faqQuestions[index].map((question, i) => (
            <details className="intl-faq" key={question}>
              <summary>{question}</summary>
              <p>{words.faqAnswers[index][i]}</p>
            </details>
          ))}
        </section>
        <section className="cta-section" id="contact">
          <div className="page-width cta-inner">
            <div>
              <h2>{text("consultation")}</h2>
              <p>{text("demoTitle")}</p>
            </div>
            <a className="button button-light" href={contact("Demo request")}>
              {text("demo")}
            </a>
          </div>
        </section>
      </main>
      <footer className="intl-footer page-width">
        <p>{text("footer")}</p>
        <a href="tel:+201118480046">+20 111 848 0046</a>
        <a href="/blog">{text("arabicArticles")}</a>
      </footer>
    </>
  );
}
