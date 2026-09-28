
import { Localized } from "./localized";
import Image from 'next/image';
import type { MarketConfig } from '../_data/markets';

export function CountryFlag({ code, className = '' }: { code: string; className?: string }) {
  return <Localized><Image className={`country-flag ${className}`} src={`https://flagcdn.com/${code === 'eu' ? 'eu' : code}.svg`} alt="" width={240} height={160} unoptimized/></Localized>;
}

export function LocalMarketSection({ market }: { market: MarketConfig }) {
  return <Localized><section className="local-market-section" id="local-market"><div className="page-width local-market-layout">
    <div className="local-market-copy" data-reveal><p className="local-country"><CountryFlag code={market.code}/><span>RedERP في {market.name}</span></p><h2>تشغيل يفهم<br/>متطلبات بلدك.</h2><p>{market.compliance}</p><a href="#contact" className="button button-primary">ناقش متطلبات شركتك</a></div>
    <div className="local-market-display" data-reveal><div className="local-flag-background" aria-hidden="true"><div className="waving-flag"><CountryFlag code={market.code}/><span className="flag-folds"/></div></div><div className="authority-signature"><span>البيئة المحلية</span><strong>{market.authorityMark ?? market.name}</strong><p>{market.authority ?? `إعداد محلي للشركات في ${market.name}`}</p></div><div className="local-market-items"><p><span>العملة</span><strong>{market.symbol} <small dir="ltr">{market.currency}</small></strong></p><p><span>الإعداد</span><strong>الفواتير والضرائب والحسابات</strong></p><p><span>البيانات</span><strong>مبيعات ومخزون ومالية مترابطة</strong></p></div></div>
  </div></section></Localized>;
}
