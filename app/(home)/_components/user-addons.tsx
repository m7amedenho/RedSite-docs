
import { Localized, useHomeLanguage } from "./localized";
import type { MarketConfig } from "../_data/markets";
import { CurrencySymbol } from "./currency-symbol";

export function UserAddons({
  market,
  annual,
}: {
  market: MarketConfig;
  annual: boolean;
}) {
  const language = useHomeLanguage();
  const number = (value: number) =>
    new Intl.NumberFormat(language === "ar" ? "ar-EG" : language, { maximumFractionDigits: 2 }).format(value);
  const currency = <CurrencySymbol code={market.currency} />;
  const options = [
    {
      code: "desk",
      title: "مستخدم مكتب إضافي",
      rate: market.userAddonsAnnual.desk,
      description: "للمحاسب، أمين المخزن، مدير المبيعات أو مدخل البيانات.",
      features: [
        "حساب مستقل على واجهة النظام بصلاحيات حسب الدور الوظيفي.",
        "بريد رسمي على @redtch.com بسعة 1 جيجابايت لكل مستخدم جديد.",
        "إضافة تلقائية لسعة البريد دون تغيير الباقة الأساسية.",
      ],
    },
    {
      code: "mobile",
      title: "مستخدم ميداني إضافي",
      rate: market.userAddonsAnnual.mobile,
      description: "لمندوب المبيعات أو التوزيع أو السائق على تطبيق Redline.",
      features: [
        "دخول إلى تطبيق الموبايل فقط، دون لوحة تحكم المكتب.",
        "ربط لحظي بالخزينة والمخازن وبيانات التشغيل.",
        "متاح للباقة الاحترافية أو عند تفعيل Redline ضمن حل مخصص.",
      ],
    },
  ];
  return (
    <Localized><section className="user-addons" aria-labelledby="user-addons-title">
      <div className="addons-heading">
        <div>
          <span>إضافات المستخدمين في {market.name}</span>
          <h3 id="user-addons-title">فريقك يكبر، وباقتك تتوسع معه.</h3>
          <p>
            أضف حسابات جديدة حسب احتياجك، مع نفس دورة دفع وتجديد اشتراكك
            الأساسي.
          </p>
        </div>
        <small>
          {annual ? "متوسط شهري بعد الخصم السنوي" : "أسعار شهرية لكل مستخدم"}
        </small>
      </div>
      <div className="addons-grid">
        {options.map((option) => (
          <article key={option.code}>
            <div className="addon-title">
              <h4>{option.title}</h4>
              <span dir="ltr">
                {option.code === "desk" ? "Desk User" : "Redline Mobile User"}
              </span>
            </div>
            <p>{option.description}</p>
            <div className="plan-amount addon-amount">
              <strong>{number(option.rate / (annual ? 12 : 10))}</strong>
              <span>
                {currency}
              </span>
            </div>
            <p className="plan-period">/ شهريا لكل مستخدم{annual ? ' عند الدفع السنوي' : ''}</p>
            <p className="plan-alternative">
              {annual ? "تُدفع وتُجدد بمبلغ " : "أو اشتراك سنوي بمبلغ "}{" "}
              {number(option.rate)} {currency} سنويا · خصم ١٦٫٦٧٪
            </p>
            <ul>
              {option.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <a
              href={`https://wa.me/201118480046?text=${encodeURIComponent(`أرغب في إضافة ${option.title} لاشتراك RedERP في ${market.name} (${annual ? "سنوي" : "شهري"})`)}`}
            >
              اطلب إضافة مستخدم
            </a>
          </article>
        ))}
      </div>
      <div className="addons-terms">
        <h4>كيف تُحسب الإضافات؟</h4>
        <p>
          <strong>مرونة المستخدمين:</strong> يمكن إضافة أو حذف المستخدمين
          الإضافيين في أي وقت خلال فترة الاشتراك.
        </p>
        <p>
          <strong>محاسبة نسبية حتى التجديد:</strong> تُحسب تكلفة المستخدم الجديد
          بحسب المدة المتبقية حتى نهاية دورة اشتراكك الأساسية، لتوحيد تاريخ
          التجديد لجميع الخدمات.
        </p>
        <p>
          <strong>سعة البريد:</strong> كل مستخدم مكتب إضافي يحصل تلقائيا على
          بريد رسمي بسعة 1 جيجابايت إضافية. مستخدم الموبايل لا يتضمن بريدا رسميا
          ضمن سعر الإضافة.
        </p>
      </div>
    </section></Localized>
  );
}
