
import { Localized } from "./localized";
import { ModuleTabList } from "./module-tab-list";
import { ModuleMediaView, type ModuleMedia } from "./module-media";
import { MazePattern } from './home-visuals';

type HeroCopy = { kicker: string; hero: string; sub: string; demo: string; explore: string; live: string; signal: string; sync: string; now: string; valueTitle: string; valueText: string; modulesTitle: string; modulesSub: string };
type Module = { id: string; title: string; titleEn: string; code: string; intro: string; points: string[]; metric: string; metricLabel: string; media?: ModuleMedia };
type VersionFeature = { code: string; title: string; en: string; intro: string; features: string[][] };

export function HeroSection({ t }: { t: HeroCopy }) {
  return <Localized><section className="hero hero-text-only"><MazePattern/><div className="hero-red" aria-hidden="true">RED</div><div className="page-width hero-copy"><p className="kicker"><span/>{t.kicker}</p><h1>{t.hero}</h1><p className="hero-description">{t.sub}</p><div className="hero-actions"><a className="button button-primary" href="/contact">{t.demo}</a><a className="button button-text" href="/solutions">{t.explore}<span aria-hidden="true">←</span></a></div><dl className="hero-facts"><div><dt>15+</dt><dd>وحدة تشغيلية مترابطة</dd></div><div><dt>100%</dt><dd>ملكية وتحكم في البيانات</dd></div><div><dt>24/7</dt><dd>وصول آمن من أي مكان</dd></div></dl></div><div className="hero-rail" aria-hidden="true"><span>RED TECHNOLOGY</span><i/></div></section></Localized>;
}

export function ValueSection({ t }: { t: HeroCopy }) {
  return <Localized><section className="value-section page-width" data-reveal><div className="section-index">RED / 01</div><div><h2>{t.valueTitle}</h2><p>{t.valueText}</p></div><div className="value-trace" aria-hidden="true"><span>DATA</span><i/><span>DECISION</span></div></section></Localized>;
}

export function ModulesSection({ t, language, modules, activeModule, onChange }: { t: HeroCopy; language: string; modules: Module[]; activeModule: number; onChange: (index: number) => void }) {
  const active = modules[activeModule];
  return <Localized><section id="platform" className="modules-section"><div className="page-width"><div className="section-heading" data-reveal><span className="section-index">RED / 02</span><div><h2>{t.modulesTitle}</h2><p>{t.modulesSub}</p></div></div><div className="module-tabs" data-reveal><ModuleTabList modules={modules} active={activeModule} onChange={onChange} /><div className="module-panel" id={`panel-${active.id}`} role="tabpanel" aria-labelledby={`tab-${active.id}`} key={active.id}><div className="module-copy"><p className="module-code">{active.code}</p><h3>{language === 'ar' ? active.title : active.titleEn}</h3><p>{active.intro}</p><ul>{active.points.map((point) => <li key={point}>{point}</li>)}</ul></div><ModuleMediaView media={active.media} title={active.title} /></div></div></div></section></Localized>;
}

export function Version16Section({ features, activeIndex, onChange }: { features: VersionFeature[]; activeIndex: number; onChange: (index: number) => void }) {
  const active = features[activeIndex];
  return <Localized><section id="version-16" className="v16-section"><svg className="v16-outline" viewBox="0 0 620 500" aria-hidden="true"><text x="300" y="390" textAnchor="middle">16</text></svg><div className="page-width"><div className="v16-head" data-reveal><div><span className="section-index">REDERP / VERSION 16</span><p>الإصدار السادس عشر من منصة RedERP</p><h2>أسرع في التشغيل. أذكى في القرار.</h2></div><div className="v16-summary"><strong>+50</strong><span>تحسينا وتطويرا عبر دورة العمل</span><p>جيل أحدث للمحاسبة والتصنيع والمخزون وسلسلة الإمداد، مع تركيز أكبر على الأداء والمرونة.</p></div></div><div className="v16-workspace" data-reveal><div className="v16-tabs" role="tablist" aria-label="مميزات RedERP 16">{features.map((feature, index) => <button type="button" key={feature.code} role="tab" aria-selected={activeIndex === index} onClick={() => onChange(index)}><span>{String(index + 1).padStart(2, '0')}</span><strong>{feature.title}</strong><small>{feature.en}</small></button>)}</div><div className="v16-panel" role="tabpanel" key={active.code}><div className="v16-panel-title"><span>{active.code}</span><h3>{active.title}</h3><p>{active.intro}</p></div><div className="v16-feature-list">{active.features.map(([title, text], index) => <article key={title}><span>{String(index + 1).padStart(2, '0')}</span><div><h4>{title}</h4><p>{text}</p></div></article>)}</div></div></div><div className="v16-foot" data-reveal><div><strong>POS</strong><span>نقاط بيع أسرع وأكثر استقرارا</span></div><div><strong>PERFORMANCE</strong><span>تقليل الأعطال وتحسين الاستجابة اليومية</span></div><div><strong>SCALE</strong><span>بنية أنسب للشركات متعددة الفروع</span></div></div></div></section></Localized>;
}
