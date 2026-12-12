"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import "./sales.css";
import { SiteFooter, SiteHeader } from "../_components/site-chrome";
import { HomeLocale } from "../_components/localized";
import { MazePattern } from "../_components/home-visuals";
import { PricingSection } from "../_components/pricing-section";
import { CtaSection, FaqSection } from "../_components/business-sections";
import { copy, languages } from "../_data/home-data";
import type { MarketConfig } from "../_data/markets";

const demo = {
  url: "https://demo.redtch.com",
  store: "https://store.demo.redtch.com",
  user: "demo@redtch.com",
  password: "demo123@",
};

const paths = [
  {
    code: "01",
    title: "المصانع",
    sub: "الإنتاج والتكلفة والجودة",
    pain: [
      "تكلفة الوحدة بتظهر بعد آخر الشهر، والقرار بيتاخد على أرقام قديمة.",
      "المواد الخام في مخزن، والإنتاج في ورقة، والفرق بيبان وقت الجرد.",
      "المرتجع وحالات الرفض من الجودة مش مربوطة بالمخزون ولا بالتكلفة.",
    ],
    fix: [
      "قوائم مواد BOM متعددة المستويات وأوامر إنتاج وتخطيط سعة، والتكلفة بتتحسب من المواد والعمل والتشغيل.",
      "المشتريات والمخزون والإنتاج على نفس الحركة، فرصيد الصنف وتكلفته من مصدر واحد.",
      "وحدة جودة لفحص استلام المواد وتسليم المنتجات، وتسجيل حالات عدم المطابقة.",
    ],
  },
  {
    code: "02",
    title: "التجارة والتوزيع",
    sub: "المخزون والتحصيل والميدان",
    pain: [
      "رقم المخزون في النظام مش رقم الرف.",
      "التحصيل بيتأخر، ومحدش عارف مين عليه كام غير لما حد يقعد يجمّع.",
      "المندوب بيبيع في السوق، والمكتب بيعرف بعد يومين.",
    ],
    fix: [
      "مستودعات متعددة وجرد وتحويلات، والرصيد بيتحدث مع كل حركة.",
      "دورة واحدة من عرض السعر للفاتورة للتحصيل، والخزائن مربوطة بالمقبوضات والمدفوعات.",
      "Redline تطبيق للمناديب مربوط بالنظام، والطلب بيوصل للمكتب من الميدان.",
    ],
  },
  {
    code: "03",
    title: "مكاتب المحاسبة",
    sub: "العملاء والتقارير والصلاحيات",
    pain: [
      "كل عميل في ملف Excel لوحده، والتقرير بيتعاد من الأول كل شهر.",
      "متابعة المستحقات والاعتمادات بتاخد وقت أكتر من الشغل نفسه.",
      "كل حاجة مفتوحة للكل، ومفيش فصل واضح بين بيانات العملاء.",
    ],
    fix: [
      "بيئة عمل منفصلة لكل عميل، فبيانات كل شركة معزولة عن التانية.",
      "تقارير مالية قابلة للتخصيص وإعادة الاستخدام، وميزان مراجعة موحد بين الشركات والفروع.",
      "صلاحيات دقيقة على مستوى الشاشة والحقل والدور الوظيفي.",
    ],
  },
];

const steps = [
  [
    "افتح الديمو",
    "بيانات الدخول على الصفحة. تجرب الحسابات والمخزون والمبيعات بنفسك، من غير ما تكلم حد.",
  ],
  [
    "احجز استشارة ٣٠ دقيقة",
    "نفهم دورة شغلك، ونقولك أنهي باقة تناسب حجمك فعلا. الاستشارة مجانية.",
  ],
  [
    "نجهز بيئة تجريبية ببياناتك",
    "بيانات افتراضية قريبة من نشاطك، وتجرب السيناريوهات الأساسية قبل أي دفع.",
  ],
];

const faqs = [
  [
    "الديمو فيه بياناتي؟",
    "لا. الديمو بيئة تجريبية ببيانات افتراضية، والتسجيل الذاتي مقفول عليها. تدخل ببيانات الدخول اللي على الصفحة وتجرب براحتك.",
  ],
  [
    "أقدر أبدأ صغير وأكبر بعدين؟",
    "نعم. يمكنك البدء بالوحدات الأساسية وعدد محدود من المستخدمين، ثم إضافة الفروع والوحدات والتكاملات مع نمو الشركة.",
  ],
  [
    "الأسعار دي نهائية؟",
    "الأسعار المعروضة للاشتراك الشهري أو السنوي حسب الباقة. إضافة المستخدمين والتدريب والتخصيص لها تسعير مستقل موضح تحت الباقات.",
  ],
  [
    "كم يستغرق التنفيذ؟",
    "تختلف المدة حسب حجم البيانات والوحدات والتكاملات. بعد جلسة تحليل أولية نقدم نطاقا وجدولا واضحين للتنفيذ.",
  ],
];

export default function SalesPage({ market }: { market: MarketConfig }) {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const t = copy.ar;
  const entryPrice = new Intl.NumberFormat("ar-EG", { maximumFractionDigits: 0 }).format(
    market.annual[0] / 10,
  );

  const selectLanguage = (nextLanguage: string) => {
    router.push(nextLanguage === "ar" ? `/${market.code}` : `/${market.code}/${nextLanguage}`);
    setMenuOpen(false);
    setLanguageOpen(false);
  };

  return (
    <HomeLocale language="ar">
      <div dir="rtl" lang="ar" className="red-home sales-page">
        <a className="skip-link" href="#main-content">انتقل إلى المحتوى</a>
        <SiteHeader
          market={market}
          t={t}
          language="ar"
          languages={languages}
          languageOpen={languageOpen}
          menuOpen={menuOpen}
          onLanguageToggle={() => setLanguageOpen((value) => !value)}
          onLanguageClose={() => setLanguageOpen(false)}
          onLanguageSelect={selectLanguage}
          onMenuToggle={() => setMenuOpen((value) => !value)}
          anchors={{ platform: `/${market.code}#platform`, industries: "#paths", pricing: "#pricing" }}
        />
        <main id="main-content">
          <section className="hero red-hero sales-hero" aria-labelledby="sales-hero-title">
            <div className="hero-maze-art" aria-hidden="true">
              <MazePattern />
            </div>
            <div className="page-width hero-copy">
              <p className="hero-location">RedERP <span /> {market.name}</p>
              <h1 id="sales-hero-title">
                حساباتك ومخزونك ومبيعاتك في نظام واحد.
                <br />
                وسعر تعرفه قبل ما تكلم حد.
              </h1>
              <p className="hero-description">
                RedERP للمصانع وشركات التجارة والتوزيع ومكاتب المحاسبة. اختار قطاعك،
                شوف مشكلتك مكتوبة، وجرّب النظام بنفسك ببيانات دخول جاهزة على الصفحة.
                الاشتراك يبدأ من {entryPrice} ج.م شهريا.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#demo">جرّب الديمو دلوقتي</a>
                <a className="button hero-explore" href="#pricing">شوف الباقات</a>
              </div>
              <div className="hero-capabilities">
                <span>من المتصفح</span>
                <span>ديمو ببيانات افتراضية</span>
                <span>{market.name} · {market.currency}</span>
              </div>
            </div>
          </section>

          <section id="paths" className="sales-paths">
            <div className="page-width">
              <div className="sales-heading">
                <span className="section-index">RED / 01</span>
                <div>
                  <h2>اختار قطاعك. المشكلة مكتوبة بكلامك.</h2>
                  <p>
                    نفس النظام، لكن كل قطاع بيدخل من الزاوية اللي بتوجعه. اقرأ اللي
                    تحت، ولو الكلام وصف شغلك، ابدأ من هناك.
                  </p>
                </div>
              </div>
              <div className="sales-path-grid">
                {paths.map((path) => (
                  <article className="sales-path" key={path.code}>
                    <span className="sales-path-code">{path.code}</span>
                    <h3>{path.title}</h3>
                    <p className="sales-path-sub">{path.sub}</p>
                    <h4>المشكلة</h4>
                    <ul className="sales-pain">
                      {path.pain.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                    <h4>اللي بيتغير</h4>
                    <ul className="sales-fix">
                      {path.fix.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                    <a className="sales-path-link" href="#pricing">
                      شوف الباقة اللي تناسب حجمك <span aria-hidden="true">←</span>
                    </a>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section id="demo" className="sales-demo">
            <div className="page-width sales-demo-inner">
              <div className="sales-demo-copy">
                <span className="section-index">RED / 02</span>
                <h2>جرّبه دلوقتي. مش محتاج تكلّم حد.</h2>
                <p>
                  الديمو مفتوح ببيانات دخول جاهزة. تدخل، تفتح شاشة الحسابات أو المخزون
                  أو المبيعات، وتشوف النظام شغال قدامك. ولو حبيت تجرب ربط المتجر، فيه
                  متجر تجريبي منفصل.
                </p>
                <div className="sales-demo-actions">
                  <a className="button button-primary" href={demo.url} target="_blank" rel="noreferrer">
                    افتح الديمو
                  </a>
                  <a className="button sales-demo-ghost" href={demo.store} target="_blank" rel="noreferrer">
                    المتجر التجريبي
                  </a>
                </div>
              </div>
              <div className="sales-demo-panel">
                <p className="sales-demo-panel-title">بيانات الدخول</p>
                <div className="sales-demo-row">
                  <span>الرابط</span>
                  <code dir="ltr">demo.redtch.com</code>
                </div>
                <div className="sales-demo-row">
                  <span>المستخدم</span>
                  <code dir="ltr">{demo.user}</code>
                </div>
                <div className="sales-demo-row">
                  <span>كلمة المرور</span>
                  <code dir="ltr">{demo.password}</code>
                </div>
                <p className="sales-demo-note">
                  الديمو بيئة تجريبية ببيانات افتراضية، والتسجيل الذاتي مقفول عليها.
                  لو البيانات دي مش شغالة، قوللنا على واتساب وهنبعتلك بيانات محدثة.
                </p>
              </div>
            </div>
          </section>

          <section id="how" className="sales-steps">
            <div className="page-width">
              <div className="sales-heading">
                <span className="section-index">RED / 03</span>
                <div>
                  <h2>من الديمو للتشغيل، في ثلاث خطوات.</h2>
                  <p>
                    مفيش خطوة بتحصل من غير موافقتك، ومفيش دفع قبل ما تجرب السيناريو
                    اللي يهمك.
                  </p>
                </div>
              </div>
              <div className="sales-step-grid">
                {steps.map(([title, text], index) => (
                  <article className="sales-step" key={title}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <PricingSection market={market} />

          <FaqSection faqs={faqs} />

          <CtaSection t={t} />
        </main>
        <SiteFooter t={t} />
      </div>
    </HomeLocale>
  );
}
