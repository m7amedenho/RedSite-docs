"use client";
import { ComparisonLogos } from "./comparison-logos";

import { Localized } from "./localized";


import { useState } from 'react';
import Image from 'next/image';
import { MazePattern } from './home-visuals';

type BusinessCopy = { industriesTitle: string; industriesText: string; advantagesTitle: string; ctaTitle: string; ctaText: string; contact: string };

export function IndustriesSection({ t, industries }: { t: BusinessCopy; industries: string[] }) {
  const [active, setActive] = useState(0);
  const details = ['تخطيط الإنتاج والمواد والتكلفة والجودة في دورة مترابطة.', 'ربط المبيعات بالمخزون والمشتريات والأسعار عبر الفروع.', 'إدارة المشروعات والموازنات والمقاولين ونسب الإنجاز.', 'تشغيل المشتريات والمخزون والفوترة مع صلاحيات دقيقة.', 'إدارة الوقت والمشروعات والفوترة وربحية كل عميل.', 'نقاط بيع سريعة متصلة لحظيا بالمخزون والحسابات.', 'ربط الطلبات والمدفوعات والشحن بالمخزون والفوترة.', 'إدارة الرسوم والمصروفات والموارد والتقارير التشغيلية.', 'رقابة مالية ومسارات اعتماد وتقارير موحدة قابلة للتدقيق.', 'إدارة المنح والموازنات والمصروفات بشفافية وتقارير واضحة.'];
  return <Localized><section id="industries" className="industries-section page-width"><div className="industries-intro" data-reveal><span className="section-index">RED / 03</span><h2>{t.industriesTitle}</h2><p>{t.industriesText}</p><aside className="industry-preview" aria-live="polite"><span>0{active + 1} / SECTOR</span><h3>{industries[active]}</h3><p>{details[active]}</p><a href="#contact">ناقش احتياجات قطاعك</a></aside></div><div className="industry-list" data-reveal>{industries.map((industry, index) => <button type="button" className={active === index ? 'is-active' : ''} onClick={() => setActive(index)} key={industry}><span>{String(index + 1).padStart(2, '0')}</span><strong>{industry}</strong><svg viewBox="0 0 80 16" aria-hidden="true"><path d="M0 8h76M69 1l7 7-7 7"/></svg></button>)}</div></section></Localized>;
}

export function ServicePromiseSection({ promises }: { promises: string[][] }) {
  return <Localized><section className="promise-section page-width"><div className="promise-head" data-reveal><span className="section-index">RED / DELIVERY</span><div><h2>اختر الفريق الذي يفهم احتياجاتك ويحوّل رؤيتك إلى تشغيل متكامل</h2><p>لا نقدم لك برنامجا فقط؛ نبني تجربة رقمية متكاملة تواكب نمو أعمالك، من التحليل والتدريب إلى الدعم والتطوير المستمر.</p><a className="button button-primary" href="#contact">اطلب عرضا توضيحيا</a></div></div><div className="promise-list">{promises.map(([title, text], index) => <article data-reveal key={title}><span>{String(index + 1).padStart(2, '0')}</span><h3>{title}</h3><p>{text}</p><svg viewBox="0 0 120 32" aria-hidden="true"><path d={index % 2 ? 'M2 24h32V8h38v16h46' : 'M2 18h25V5h41v23h50'}/></svg></article>)}</div></section></Localized>;
}

export function ConnectedProductsSection({ products }: { products: string[][] }) {
  const logos = [
    { name: 'Paymob', file: 'paymob.png', shape: 'wordmark' },
    { name: 'Fawry', file: 'fawry.png', shape: 'wordmark' },
    { name: 'Google Drive', file: 'google-drive.png', shape: 'mark' },
    { name: 'Telegram', file: 'telegram.svg', shape: 'mark' },
    { name: 'WhatsApp', file: 'whatsapp.svg', shape: 'mark' },
    { name: 'Shopify', file: 'shopify.svg', shape: 'mark' },
    { name: 'WooCommerce', file: 'woocommerce.svg', shape: 'wordmark' },
    { name: 'Stripe', file: 'stripe.svg', shape: 'wordmark' },
  ];
  return <Localized><section className="connected-section page-width"><div className="connected-head" data-reveal><span className="section-index">RED / CONNECT</span><h2>RedERP يعمل مع أدواتك، وليس بعيدا عنها</h2><p>وسع إمكانيات النظام وحافظ على ترابط العمليات والبيانات من المكتب أو الهاتف أو المتجر الإلكتروني.</p></div><div className="integration-logos" data-reveal aria-label="أمثلة للتكاملات">{logos.map((logo) => <div className={`integration-logo integration-logo-${logo.shape}`} title={logo.name} key={logo.name}><Image src={`/integrations/${logo.file}`} alt={logo.name} width={150} height={64}/></div>)}</div><div className="connected-list">{products.map(([title, text], index) => <article key={title} data-reveal><div className="connected-signal" aria-hidden="true"><span>{String(index + 1).padStart(2, '0')}</span><i/><b/></div><h3>{title}</h3><p>{text}</p><a href="#platform">تعرف على المزيد</a></article>)}</div></section></Localized>;
}

export function InsightsSection({ insights }: { insights: string[][] }) {
  return <Localized><section className="insights-section"><div className="page-width"><div className="insights-head" data-reveal><div><span className="section-index">RED / INSIGHTS</span><h2>آخر المقالات والخبرات العملية</h2></div><LinkButton/></div><div className="insights-list">{insights.map(([title, text], index) => <article key={title} data-reveal><span>مقال · {String(index + 1).padStart(2, '0')}</span><h3>{title}</h3><p>{text}</p><a href="/blog">قراءة المقال<span aria-hidden="true">←</span></a></article>)}</div></div></section></Localized>;
}

function LinkButton() { return <Localized><a className="button button-text" href="/blog">مشاهدة كل المقالات<span aria-hidden="true">←</span></a></Localized>; }

export function AdvantagesSection({ t, advantages }: { t: BusinessCopy; advantages: string[][] }) {
  return <Localized><section className="advantages-section"><div className="page-width"><div className="section-heading light" data-reveal><span className="section-index">RED / 04</span><h2>{t.advantagesTitle}</h2></div><div className="advantage-list">{advantages.map(([title, text], index) => <article key={title} data-reveal><span>{String(index + 1).padStart(2, '0')}</span><h3>{title}</h3><p>{text}</p><svg viewBox="0 0 160 54" aria-hidden="true"><path d={index % 2 ? 'M2 36h42V12h44v30h69' : 'M2 28h33V8h47v38h36V20h39'}/></svg></article>)}</div></div></section></Localized>;
}

export function ImplementationSection({ steps }: { steps: string[][] }) {
  return <Localized><section className="implementation-section page-width"><div className="section-heading" data-reveal><span className="section-index">RED / 05</span><div><h2>من التحليل إلى التشغيل في مسار واضح</h2><p>تنفيذ ERP ناجح لا يبدأ بالشاشات؛ يبدأ بفهم العمل، وتنظيف البيانات، وتجهيز الفريق للتغيير.</p></div></div><div className="implementation-track">{steps.map(([title, text], index) => <article key={title} data-reveal><span>{String(index + 1).padStart(2, '0')}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div></section></Localized>;
}

export function ComparisonSection({ comparisons }: { comparisons: string[][] }) {
  const systems = ['Odoo', 'SAP Business One', 'NetSuite', 'Zoho One', 'QuickBooks'];
  return <Localized><section className="comparison-section"><div className="page-width"><div className="comparison-head" data-reveal><div><span className="section-index">RED / 06</span><h2>مقارنة واضحة قبل اتخاذ القرار</h2></div><p>نقارن نطاق التشغيل والتخصيص والتكلفة والتوسع بصورة مبسطة؛ والاختيار النهائي يعتمد على حجم الشركة وتعقيد عملياتها.</p></div><ComparisonLogos /><div className="comparison-table" data-reveal><div className="comparison-row comparison-header"><span>عنصر المقارنة</span><strong>RedERP</strong><strong>حلول أخرى</strong></div>{comparisons.map(([item, red, traditional]) => <div className="comparison-row" key={item}><span>{item}</span><strong>{red}</strong><p>{traditional}</p></div>)}</div></div></section></Localized>;
}

export function FaqSection({ faqs }: { faqs: string[][] }) {
  const [open, setOpen] = useState(0);
  return <Localized><section className="faq-section page-width"><div className="faq-intro" data-reveal><span className="section-index">RED / FAQ</span><h2>أسئلة شائعة قبل تطبيق RedERP</h2><p>إجابات مباشرة تساعدك على تقييم النظام قبل بدء جلسة التحليل.</p></div><div className="faq-list" data-reveal>{faqs.map(([question, answer], index) => <div className={`faq-item ${open === index ? 'is-open' : ''}`} key={question}><button type="button" aria-expanded={open === index} onClick={() => setOpen(open === index ? -1 : index)}><span>{String(index + 1).padStart(2, '0')}</span><strong>{question}</strong><i aria-hidden="true"/></button><div className="faq-answer"><div><p>{answer}</p></div></div></div>)}</div></section></Localized>;
}

export function CtaSection({ t }: { t: BusinessCopy }) {
  return <Localized><section id="contact" className="cta-section"><MazePattern/><div className="page-width cta-inner" data-reveal><div><span>RED TECHNOLOGY / DIGITAL TRANSFORMATION</span><h2>{t.ctaTitle}</h2><p>{t.ctaText}</p></div><a className="button button-light" href="tel:+201118480046">{t.contact}<small dir="ltr">+20 111 848 0046</small></a></div></section></Localized>;
}
