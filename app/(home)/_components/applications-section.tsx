import Image from "next/image";
import Link from "next/link";
import logo from "@/app/assests/RedTech.svg";
import comingSoon from "@/app/assests/coming soon.png";
import { Localized } from "./localized";

const playStoreUrl = "https://play.google.com/store/apps/details?id=com.redtech.redline&hl=en";
const lahzaPlayStoreUrl = "https://play.google.com/store/apps/details?id=com.redtech.lahza";

function StoreAvailability({ playStore, appName = "Redline" }: { playStore?: string; appName?: string }) {
  return <div className="red-app-stores">
    {playStore
      ? <a className="red-store-image red-store-image-google red-store-link" href={playStore} target="_blank" rel="noopener noreferrer"><Image src="/store/google-play-badge.png" alt={`Get it on Google Play — ${appName}`} width={564} height={168} sizes="216px" /></a>
      : <div className="red-store-image red-store-image-google"><Image src={comingSoon} alt="Google Play — Coming soon" sizes="180px" /></div>}
    <div className="red-store-image red-store-image-apple"><Image src={comingSoon} alt="App Store — Coming soon" sizes="180px" /></div>
  </div>;
}

export function ApplicationsSection() {
  return <Localized><section className="red-applications page-width" id="applications" aria-labelledby="applications-title">
    <header className="red-apps-heading"><span className="section-index">RED / 01</span><div><h2 id="applications-title">أنظمتنا. لكل تجربة، حلّها.</h2><p>من إدارة شركتك إلى فريقك في الميدان، نقدم تطبيقات واضحة الدور ومترابطة حين تحتاجها.</p></div></header>
    <div className="red-connected-apps">
      <article className="red-app red-app-erp">
        <div className="red-app-identity"><Image src={logo} alt="" width={72} height={72}/><div><span>تطبيق ويب لإدارة الأعمال</span><h3 dir="ltr">RedERP</h3></div></div>
        <p className="red-app-lead">مركز أعمالك، من شاشة واحدة.</p>
        <p>نظام تخطيط موارد المؤسسات لإدارة الحسابات والمخزون والمبيعات والمشتريات والتصنيع. تطبيق ويب مبني على ERPNext، يربط بيانات شركتك ودورة العمل في منصة واحدة.</p>
        <ul className="red-app-capabilities"><li>الحسابات والمالية</li><li>المخزون والمبيعات</li><li>التصنيع والموارد البشرية</li></ul>
        <Link className="red-app-link" href="#platform">استكشف RedERP <span aria-hidden="true">←</span></Link>
        <div className="red-app-bottom"><span>من المتصفح</span><span>Web application</span></div>
      </article>
      <article className="red-app red-app-line">
        <div className="red-app-identity"><Image src="/product/redline.png" alt="" width={72} height={72}/><div><span>تطبيق مندوبي المبيعات</span><h3 dir="ltr">Redline</h3></div></div>
        <p className="red-app-lead">المكتب والميدان، على نفس الخط.</p>
        <p>تطبيق موبايل مبني باستخدام Flutter، متكامل مع RedERP لربط المندوبين بالمخزون والخزينة. يعمل دون اتصال ويزامن البيانات عند عودة الإنترنت حسب إعدادات التشغيل.</p>
        <ul className="red-app-capabilities"><li>متصل بـ RedERP</li><li>Offline-first</li><li>Flutter</li></ul>
        <Link className="red-app-link" href="/blog/redline-sales-representatives">تعرّف على Redline <span aria-hidden="true">←</span></Link>
        <StoreAvailability playStore={playStoreUrl}/>
      </article>
    </div>
    <div className="red-apps-connection"><svg viewBox="0 0 36 24" aria-hidden="true"><path d="M2 8h30m-5-5 5 5-5 5M34 16H4m5-5-5 5 5 5"/></svg><p>RedERP وRedline يعملان معًا ضمن منظومة أعمال واحدة.</p></div>
    <div className="red-apps-divider"><span>تجربة مستقلة من RED</span></div>
    <article className="red-app-lahza">
      <div className="red-lahza-brand"><Image src="/product/lahza.png" alt="لحظة" width={240} height={88} sizes="240px"/></div>
      <div className="red-lahza-copy"><span>برنامج حسابات للعمل الميداني</span><h3>لحظة <small dir="ltr">Lahza</small></h3><p>برنامج حسابات متكامل لإدارة المبيعات والمخزون والعملاء أثناء التنقل والتعامل المباشر. تطبيق مستقل عن RedERP وRedline، قريبًا على هاتفك.</p><Link className="red-app-link" href="/blog/lahza-app">تعرّف على تطبيق لحظة <span aria-hidden="true">←</span></Link></div>
      <StoreAvailability playStore={lahzaPlayStoreUrl} appName="Lahza"/>
    </article>
  </section></Localized>;
}
