import Image from 'next/image';
import { Localized } from './localized';

const symbols: Record<string, { text: string; name: string; asset?: string }> = {
  SAR: { text: '', name: 'ريال سعودي', asset: 'sar.svg' },
  AED: { text: '', name: 'درهم إماراتي', asset: 'aed.svg' },
  OMR: { text: '', name: 'ريال عُماني', asset: 'omr.svg' },
  EGP: { text: 'ج.م', name: 'جنيه مصري' },
  QAR: { text: 'ر.ق', name: 'ريال قطري' },
  KWD: { text: 'د.ك', name: 'دينار كويتي' },
  BHD: { text: 'د.ب', name: 'دينار بحريني' },
  USD: { text: '$', name: 'دولار أمريكي' },
  EUR: { text: '€', name: 'يورو' },
  GBP: { text: '£', name: 'جنيه إسترليني' },
};

export function CurrencySymbol({ code }: { code: string }) {
  const currency = symbols[code];
  return <Localized><span className={`currency-symbol currency-symbol-${code.toLowerCase()}`} title={currency?.name ?? code}>{currency?.asset ? <Image src={`/currencies/${currency.asset}`} alt={currency.name} width={32} height={32}/> : <span aria-label={currency?.name ?? code}>{currency?.text ?? code}</span>}</span></Localized>;
}
