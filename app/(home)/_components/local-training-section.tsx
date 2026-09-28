
import { Localized, useHomeLanguage } from "./localized";
import { CurrencySymbol } from "./currency-symbol";
import type { MarketConfig } from "../_data/markets";

const packages = [
  {
    hours: "ساعتان",
    name: "التدريب السريع",
    detail:
      "الدخول إلى النظام، إضافة العملاء والموردين وتسجيل الحركات الأساسية.",
    schedule: "جلسة تأسيسية",
  },
  {
    hours: "5 ساعات",
    name: "تدريب الأقسام",
    detail:
      "تدريب المحاسب وأمين المخزن على القيود والخزينة والجرد، وتدريب المناديب على Redline عند اشتراكهم.",
    schedule: "مقسمة على يومين أو ثلاثة",
  },
  {
    hours: "10 ساعات",
    name: "التدريب الإداري الشامل",
    detail:
      "إدارة الصلاحيات وإعدادات النظام والتقارير الختامية والموارد البشرية والرواتب.",
    schedule: "مقسمة على أسبوع",
  },
];

export function LocalTrainingSection({ market }: { market: MarketConfig }) {
  const language = useHomeLanguage();
  return (
    <Localized><section className="enablement-section page-width">
      <div className="demo-process" data-reveal>
        <h2>
          جرّب النظام
          <br />
          قبل أي التزام.
        </h2>
        <ol>
          <li>
            <b>01</b>
            <div>
              <h3>اجتماع أونلاين لمدة 30 دقيقة</h3>
              <p>لفهم دورة العمل والتحديات والأولويات.</p>
            </div>
          </li>
          <li>
            <b>02</b>
            <div>
              <h3>تجهيز بيئة تجريبية</h3>
              <p>ببيانات افتراضية قريبة من نشاط شركتك.</p>
            </div>
          </li>
          <li>
            <b>03</b>
            <div>
              <h3>تجربة عملية قبل الدفع</h3>
              <p>اختبر السيناريوهات الأساسية وتأكد من ملاءمة الحل.</p>
            </div>
          </li>
        </ol>
        <a className="button button-primary" href="#contact">
          احجز الاستشارة المجانية
        </a>
      </div>
      <div className="training" data-reveal>
        <h2>
          استشارات مجانية.
          <br />
          تدريب على مقاس فريقك.
        </h2>
        <p>
          الاستشارات الإدارية والتقنية مجانية دائما، وتشمل تحليل دورة العمل
          وأفضل الممارسات المحاسبية والإدارية وتوجيه فريقك إلى الإعداد القياسي
          المناسب.
        </p>
        <p>
          التدريب أونلاين فقط عبر Zoom أو Google Meet، مع إمكانية تسجيل الجلسات
          وتسليمها كمرجع لتدريب الموظفين مستقبلا.
        </p>
        <div className="training-list">
          {packages.map((item, index) => (
            <article key={item.name}>
              <span>{item.hours}</span>
              <h3>{item.name}</h3>
              <strong>
                {new Intl.NumberFormat(language === "ar" ? "ar-EG" : language, {
                  maximumFractionDigits: 2,
                }).format(market.training[index])}{" "}
                <CurrencySymbol code={market.currency} />
              </strong>
              <p>{item.schedule}</p>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>
        {["sa", "ae", "qa", "kw", "bh", "om"].includes(market.code) ? (
          <p className="training-currency-note">
            أسعار التدريب المحلية تقديرية، ويُعتمد السعر النهائي في عرض الخدمة
            قبل الحجز.
          </p>
        ) : null}
        <small>
          رسوم التدريب مرة واحدة عند طلب الخدمة، ومستقلة عن تجديد الاشتراك.
          الدعم الفني مدفوع بخطط مستقلة، والصيانة والتحديثات مجانية طوال
          الاشتراك.
        </small>
      </div>
    </section></Localized>
  );
}
