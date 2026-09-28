"use client";
import { Localized, useHomeLanguage } from "./localized";


import { useState } from "react";
import type { MarketConfig } from "../_data/markets";
import { CurrencySymbol } from "./currency-symbol";
import { UserAddons } from "./user-addons";

const sharedFeatures = [
  [
    "إدارة الحسابات والتقارير المالية",
    "متابعة القيود والأرصدة والمصروفات والتقارير من مصدر بيانات موحد.",
  ],
  [
    "إدارة المبيعات والمشتريات",
    "دورة مترابطة من عروض الأسعار والطلبات إلى الفواتير والتحصيل والمدفوعات.",
  ],
  [
    "إدارة المخزون · مستودعات متعددة",
    "متابعة أرصدة الأصناف وحركات المخزون والتحويلات والجرد بين المستودعات.",
  ],
  [
    "إدارة الخزينة المخصصة · خزائن متعددة",
    "تسجيل المقبوضات والمدفوعات والتحويلات مع متابعة رصيد كل خزينة.",
  ],
  [
    "نقاط البيع (POS)",
    "تشغيل المبيعات في نقاط البيع وربطها بالمخزون والحسابات.",
  ],
  [
    "استشارات إدارية وتقنية مجانية",
    "تحليل دورة العمل وتوصيات أفضل الممارسات والإعداد القياسي، مجانا في كل مرة.",
  ],
] as const;
const plans = [
  {
    code: "Starter",
    name: "المبدئية",
    description: "بداية متكاملة للمحلات والشركات الناشئة.",
    desk: "مستخدم مكتب واحد",
    mail: "بريد رسمي واحد · 1 جيجابايت",
    hr: false,
    mobile: false,
  },
  {
    code: "Standard",
    name: "الأساسية",
    description: "تشغيل يومي متكامل مع إدارة فريقك ورواتبه.",
    desk: "مستخدم مكتب واحد",
    mail: "بريد رسمي واحد · 1.5 جيجابايت",
    hr: true,
    mobile: false,
  },
  {
    code: "Advanced",
    name: "المتوسطة",
    description: "للمحاسب وأمين المخزن والمدير في فريق واحد.",
    desk: "3 مستخدمين مكتب",
    mail: "3 حسابات بريد · 3 جيجابايت إجمالا",
    hr: true,
    mobile: false,
  },
  {
    code: "Professional",
    name: "الاحترافية",
    description: "لشركات التوزيع والمصانع وفرق البيع الميداني.",
    desk: "3 مستخدمين مكتب",
    mail: "8 حسابات بريد · 5 جيجابايت إجمالا",
    hr: true,
    mobile: true,
  },
];

function Detail({
  text,
  explanation,
  included = true,
}: {
  text: string;
  explanation?: string;
  included?: boolean;
}) {
  return (
    <Localized><li className={included ? "plan-included" : "plan-excluded"}>
      <span className="feature-state" aria-hidden="true">
        {included ? "✓" : "—"}
      </span>
      <span>
        {text}
        {explanation ? (
          <button type="button" className="plan-help" aria-label={explanation}>
            <span aria-hidden="true">?</span>
            <span role="tooltip">{explanation}</span>
          </button>
        ) : null}
        {!included ? <small>غير مشمول</small> : null}
      </span>
    </li></Localized>
  );
}

export function PricingSection({ market }: { market: MarketConfig }) {
  const language = useHomeLanguage();
  const [annual, setAnnual] = useState(false);
  const number = (value: number) =>
    new Intl.NumberFormat(language === "ar" ? "ar-EG" : language, { maximumFractionDigits: 2 }).format(value);
  const currency = <CurrencySymbol code={market.currency} />;
  return (
    <Localized><section id="pricing" className="plans-section">
      <div className="page-width">
        <div className="plans-heading" data-reveal>
          <div>
            <span className="plans-market">باقات RedERP في {market.name}</span>
            <h2>
              كل ما تحتاجه.
              <br />
              بسعر واضح من البداية.
            </h2>
            <p>
              اختر حجم فريقك. كل باقة تشمل التشغيل الأساسي والاستشارات، وتوضح
              الخدمات المشمولة والاختيارية.
            </p>
          </div>
          <div className="plans-billing">
            <span>طريقة الدفع</span>
            <div role="group" aria-label="طريقة دفع الاشتراك">
              <button
                type="button"
                aria-pressed={!annual}
                onClick={() => setAnnual(false)}
              >
                شهري
              </button>
              <button
                type="button"
                aria-pressed={annual}
                onClick={() => setAnnual(true)}
              >
                سنوي <small>وفر شهرين</small>
              </button>
            </div>
            <p>{annual ? 'السعر متوسط شهري؛ يُدفع الاشتراك السنوي كاملا مقدمًا.' : 'الاشتراك السنوي = تكلفة 10 أشهر · خصم ١٦٫٦٧٪'}</p>
          </div>
        </div>
        <p className="plan-scroll-hint">مرّر أفقيا لمقارنة الباقات جنبًا إلى جنب.</p>
        <div className="plan-cards plan-cards-enterprise">
          {plans.map((plan, index) => (
            <article
              className={`plan-card ${plan.mobile ? "plan-professional" : ""}`}
              key={plan.code}
            >
              <header>
                <span>{plan.code}</span>
                <h3>{plan.name}</h3>
                <p>{plan.description}</p>
              </header>
              <div className="plan-amount">
                <strong>
                  {number(market.annual[index] / (annual ? 12 : 10))}
                </strong>
                <span>
                  {currency}
                </span>
              </div>
              <p className="plan-period">/ شهريا{annual ? " عند الدفع السنوي" : ""}</p>
              <p className="plan-alternative">
                {annual ? "تُدفع وتُجدد بمبلغ " : "أو اشتراك سنوي بمبلغ "}
                {number(market.annual[index])} {currency} سنويا
              </p>
              <p className="annual-saving">
                {annual
                  ? `خصم ${number(100 / 6)}٪ — توفير شهرين مقارنة بالدفع الشهري`
                  : "الدفع السنوي يوفر ١٦٫٦٧٪"}
              </p>
              <a
                className="plan-select"
                href={`https://wa.me/201118480046?text=${encodeURIComponent(`أرغب في باقة RedERP ${plan.code} في ${market.name} (${annual ? "سنوي" : "شهري"})`)}`}
              >
                اختر الباقة
              </a>
              <ul aria-label={`تفاصيل الباقة ${plan.name}`}>
                <Detail
                  text={plan.desk}
                  explanation="مستخدم مكتب بحساب مستقل للعمل على واجهة النظام. حسابات المناديب الميدانيين منفصلة عن مستخدمي المكتب."
                />
                <Detail
                  text={plan.mobile ? "5 مستخدمين ميدانيين للمناديب" : "مستخدمون ميدانيون للمناديب"}
                  included={plan.mobile}
                  explanation="خمسة حسابات على تطبيق Redline للمتابعة الميدانية، بالإضافة إلى مستخدمي المكتب الثلاثة."
                />
                <Detail
                  text={plan.mail}
                  explanation="بريد باسم شركتك على @redtch.com، وهو نفس البريد المستخدم للدخول إلى النظام. لا تتضمن الباقة شراء دومين خاص. مساحة البريد منفصلة عن قاعدة بيانات النظام."
                />
                {sharedFeatures.map(([text, explanation]) => (
                  <Detail key={text} text={text} explanation={explanation} />
                ))}
                <Detail
                  text="إدارة الموارد البشرية والرواتب (HRMS)"
                  included={plan.hr}
                  explanation="إدارة بيانات الموظفين والحضور والإجازات والرواتب."
                />
                <Detail
                  text="تطبيق Redline للمناديب بربط لحظي"
                  included={plan.mobile}
                  explanation="تطبيق العمل الميداني للمناديب مرتبط بالنظام. متاح ضمن الباقة الاحترافية فقط."
                />
              </ul>
            </article>
          ))}
        </div>
          <article className="plan-card plan-enterprise">
            <header>
              <span>Enterprise · Customization</span>
              <h3>باقة الشركات</h3>
              <p>حل مصمم للشركات ذات العمليات المتقدمة والفروع والتكاملات الخاصة.</p>
            </header>
            <div className="enterprise-quote">عرض سعر مخصص</div>
            <p className="plan-alternative">بدون سعر ثابت؛ نحدد التكلفة بعد دراسة احتياجات شركتك ونطاق التنفيذ.</p>
            <p className="annual-saving">استشارة إدارية وتقنية مجانية</p>
            <a className="plan-select" href={`https://wa.me/201118480046?text=${encodeURIComponent(`أرغب في استشارة مجانية حول باقة الشركات والتخصيص في RedERP في ${market.name}`)}`}>احجز استشارة مجانية</a>
            <ul aria-label="تفاصيل باقة الشركات المخصصة">
              <Detail text="تخصيص النظام حسب دورة عمل شركتك" explanation="نحلل الإجراءات المطلوبة ونحدد الإعدادات القياسية والتعديلات البرمجية في عرض نطاق واضح قبل التنفيذ."/>
              <Detail text="حقول وشاشات وتقارير مخصصة"/>
              <Detail text="مسارات اعتماد وصلاحيات حسب الهيكل الإداري"/>
              <Detail text="تكاملات API مع خدماتك وأنظمتك" explanation="تُحدد الأنظمة المطلوبة وجدوى الربط ومتطلبات الطرف الآخر ضمن دراسة المشروع."/>
              <Detail text="عدد المستخدمين والفروع حسب الاحتياج" explanation="تحدد أعداد الحسابات وسعة الاستضافة والبريد في العرض المخصص، وليست غير محدودة تلقائيا."/>
              <Detail text="تحديد الوحدات وRedline حسب نطاق المشروع"/>
              <Detail text="خطة لنقل البيانات وبدء التشغيل"/>
              <Detail text="صيانة وتحديثات مجانية طوال الاشتراك"/>
            </ul>
            <p className="enterprise-note">التطوير والتدريب والدعم الفني تُحدد تكلفتها بصورة مستقلة في العرض؛ الاستشارات مجانية دائمًا.</p>
          </article>
        <UserAddons market={market} annual={annual} />
        <div className="plan-conditions" data-reveal>
          <div>
            <h3>مشمول في جميع الباقات</h3>
            <ul>
              <Detail
                text="استضافة سحابية سريعة على أقراص NVMe"
                explanation="تخزين سريع لبيئة تشغيل النظام."
              />
              <Detail text="نسخ احتياطي آلي يومي للبيانات" />
              <Detail text="تحديثات النظام والصيانة الدورية مجانا" />
              <Detail text="رسوم تأسيس مجانية تماما للنسخ القياسية" />
              <Detail text="استشارات إدارية وتقنية مجانية دائما" />
            </ul>
          </div>
          <div>
            <h3>خدمات اختيارية بتسعير مستقل</h3>
            <p>
              <strong>التدريب:</strong> جلسات أونلاين مدفوعة بحسب حجم الفريق
              ونطاق التدريب.
            </p>
            <p>
              <strong>الدعم الفني:</strong> خدمة مدفوعة بخطط مستقلة حسب مستوى
              الاستجابة المطلوب.
            </p>
            <p>
              <strong>التخصيص:</strong> التعديلات البرمجية ومسارات العمل الخاصة
              تُسعر بشكل مستقل.
            </p>
            <p className="mail-condition">
              البريد الرسمي على <b dir="ltr">@redtch.com</b>. لا تتضمن الباقات
              شراء نطاق خاص بالشركة، وسعة البريد منفصلة عن تخزين قاعدة البيانات.
            </p>
          </div>
        </div>
      </div>
    </section></Localized>
  );
}
