export type MarketConfig = {
  code: string;
  name: string;
  currency: string;
  symbol: string;
  annual: readonly number[];
  userAddonsAnnual: { desk: number; mobile: number };
  authority?: string;
  authorityMark?: string;
  compliance: string;
  training: readonly number[];
  trainingCurrency: string;
};

const arabAnnual = [100, 150, 300, 500];
const internationalTraining = [30, 70, 130];
const localCompliance = 'نهيئ العملات ودليل الحسابات والضرائب والفواتير بما يناسب نشاط الشركة ومتطلبات بلد التشغيل، ويُحدد نطاق التكامل المحلي أثناء الاستشارة.';
const countryNames: Record<string, string> = {
  eg: 'مصر', sa: 'السعودية', ae: 'الإمارات', qa: 'قطر', kw: 'الكويت', bh: 'البحرين', om: 'عُمان',
  jo: 'الأردن', lb: 'لبنان', iq: 'العراق', sy: 'سوريا', ps: 'فلسطين', ye: 'اليمن', sd: 'السودان', ly: 'ليبيا',
  tn: 'تونس', dz: 'الجزائر', ma: 'المغرب', mr: 'موريتانيا', so: 'الصومال', dj: 'جيبوتي', km: 'جزر القمر',
  us: 'الولايات المتحدة', gb: 'المملكة المتحدة', de: 'ألمانيا', fr: 'فرنسا', it: 'إيطاليا', eu: 'الاتحاد الأوروبي',
};

export const markets: Record<string, MarketConfig> = Object.fromEntries(
  Object.entries(countryNames).map(([code, name]) => [code, {
    code, name, currency: 'USD', symbol: '$', annual: arabAnnual, userAddonsAnnual: { desk: 80, mobile: 50 },
    compliance: localCompliance, training: internationalTraining, trainingCurrency: '$',
  }]),
);

Object.assign(markets, {
  eg: { ...markets.eg, currency: 'EGP', symbol: 'جنيه', annual: [3000, 5000, 10000, 18000], authority: 'مصلحة الضرائب المصرية', authorityMark: 'ETA', compliance: 'تهيئة الفاتورة والإيصال الإلكتروني، وإدارة القيمة المضافة وربط مستندات المبيعات بالقيود المحاسبية. يُحدد نطاق الربط ومتطلبات التسجيل أثناء تنفيذ المشروع.', training: [800, 1800, 3500], trainingCurrency: 'جنيه' },
  sa: { ...markets.sa, currency: 'SAR', symbol: 'ريال سعودي', annual: [900, 1500, 3000, 5000], authority: 'هيئة الزكاة والضريبة والجمارك', authorityMark: 'ZATCA', compliance: 'تهيئة الفوترة الإلكترونية والبيانات الضريبية وفق متطلبات تشغيل الشركة في المملكة، وتحديد متطلبات الربط ونطاق التنفيذ أثناء الاستشارة.' },
  ae: { ...markets.ae, currency: 'AED', symbol: 'درهم', annual: [900, 1500, 3000, 5000], authority: 'الهيئة الاتحادية للضرائب', authorityMark: 'FTA', compliance: 'إعداد ضريبة القيمة المضافة والفواتير والتقارير الضريبية للشركة في الإمارات، مع مراجعة متطلبات النشاط وتحديد نطاق التكامل قبل التنفيذ.' },
  qa: { ...markets.qa, currency: 'QAR', symbol: 'ريال قطري', annual: [900, 1500, 3000, 5000] },
  kw: { ...markets.kw, currency: 'KWD', symbol: 'دينار كويتي', annual: [75, 125, 250, 400] },
  bh: { ...markets.bh, currency: 'BHD', symbol: 'دينار بحريني', annual: [90, 150, 300, 500] },
  om: { ...markets.om, currency: 'OMR', symbol: 'ريال عُماني', annual: [90, 150, 300, 500] },
  us: { ...markets.us, annual: [150, 250, 500, 900] },
  gb: { ...markets.gb, currency: 'GBP', symbol: '£', annual: [120, 200, 400, 750], trainingCurrency: '£' },
});
for (const code of ['de', 'fr', 'it', 'eu']) {
  markets[code] = { ...markets[code], currency: 'EUR', symbol: '€', annual: [150, 250, 500, 900], trainingCurrency: '€' };
}

const addonRates: Record<string, readonly [number, number]> = {
  eg: [2500, 1500], sa: [800, 500], ae: [800, 500], qa: [800, 500],
  kw: [60, 40], om: [80, 50], bh: [80, 50], us: [150, 100],
  de: [150, 100], fr: [150, 100], it: [150, 100], eu: [150, 100], gb: [120, 80],
};
// Indicative local training tariffs, not a live foreign-exchange quotation.
const trainingRates: Record<string, readonly number[]> = {
  sa: [112.5, 262.5, 487.5], ae: [110, 257, 477], qa: [109, 255, 473],
  kw: [9.2, 21.5, 40], bh: [11.3, 26.3, 49], om: [11.5, 27, 50],
};
for (const [code, training] of Object.entries(trainingRates)) {
  markets[code] = { ...markets[code], training, trainingCurrency: markets[code].symbol };
}
for (const [code, [desk, mobile]] of Object.entries(addonRates)) {
  markets[code] = { ...markets[code], userAddonsAnnual: { desk, mobile } };
}

export function resolveMarket(code: string | null | undefined) {
  const normalized = code?.toLowerCase();
  if (normalized === 'uk') return 'gb';
  if (normalized && normalized in markets) return normalized;
  if (normalized && ['at','be','bg','hr','cy','cz','dk','ee','fi','gr','hu','ie','lv','lt','lu','mt','nl','pl','pt','ro','sk','si','es','se'].includes(normalized)) return 'eu';
  return 'eg';
}
