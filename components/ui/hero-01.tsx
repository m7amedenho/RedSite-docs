
import { Localized } from "@/app/(home)/_components/localized";
import { HeroWordmark } from '@/app/(home)/_components/hero-wordmark';
import { MazePattern } from '@/app/(home)/_components/home-visuals';
import type { MarketConfig } from '@/app/(home)/_data/markets';

type Props = { market: MarketConfig; language: string; demo: string; explore: string; headline: string; description: string };

// Text-led adaptation of the supplied hero reference using RedERP's visual identity.
export default function RedErpHero({ market, language, demo, explore, headline, description }: Props) {
  const arabic = language === 'ar';
  return <Localized><section className="hero red-hero" aria-labelledby="hero-title">
    <div className="hero-maze-art" aria-hidden="true"><MazePattern/><svg className="maze-route" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice"><path d="M0 600h130V280h180v150h145V130h210v130h210v170h180V210h140v460h245"/><path d="M0 760h270V580h280v160h200V550h190v210h250V400h250"/></svg></div>
    <HeroWordmark/>
    <div className="page-width hero-copy">
      <p className="hero-location">RedERP <span/> {market.name}</p>
      <h1 id="hero-title">{arabic ? <>أعمالك مترابطة.<br/>قراراتك أوضح.</> : headline}</h1>
      <p className="hero-description">{arabic ? 'الحسابات والمخزون والمبيعات والتصنيع، في منصة واحدة. مع RedERP تدير تفاصيل اليوم وتخطط لخطوتك القادمة بثقة.' : description}</p>
      <div className="hero-actions"><a className="button button-primary" href="#contact">{demo}</a><a className="button hero-explore" href="#platform">{explore}</a></div>
      <div className="hero-capabilities"><span>{arabic ? 'حسابات ومخزون' : 'Finance & inventory'}</span><span>{arabic ? 'مبيعات وتصنيع' : 'Sales & manufacturing'}</span><span>{arabic ? 'موارد بشرية' : 'People & payroll'}</span></div>
    </div>
    <a className="hero-scroll" href="#platform">{arabic ? 'تعرّف على منصة RedERP' : 'Discover RedERP'}<span aria-hidden="true"/></a>
  </section></Localized>;
}
