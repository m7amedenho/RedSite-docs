export type FlagCode = 'ar' | 'en' | 'fr' | 'it' | 'de' | 'eg' | 'sa' | 'ae';

const sharedProps = {
  className: 'flag-icon',
  viewBox: '0 0 30 20',
  role: 'img',
} as const;

export function FlagIcon({ code }: { code: FlagCode }) {
  if (code === 'ar' || code === 'eg') {
    return <svg {...sharedProps} aria-label="علم مصر"><path fill="#ce1126" d="M0 0h30v6.67H0z"/><path fill="#fff" d="M0 6.67h30v6.66H0z"/><path fill="#000" d="M0 13.33h30V20H0z"/><path fill="#c6a23a" d="M14.1 8.15h1.8l.65 1.25-.48 2.3H13.9l-.47-2.3z"/><path fill="#c6a23a" d="m13.45 8.3-.75-.55.44 1.36m3.41-.81.75-.55-.44 1.36" stroke="#c6a23a" strokeWidth=".3"/></svg>;
  }

  if (code === 'sa') {
    return <svg {...sharedProps} aria-label="علم السعودية"><path fill="#006c35" d="M0 0h30v20H0z"/><path fill="none" stroke="#fff" strokeWidth="1" d="M8 14.6h14M19.5 13.2c1.4 0 2.2.6 2.5 1.4"/><path fill="#fff" d="M8 6.2h14v.8H8zm2 1.8h10v.7H10zm1.5 1.7h7v.7h-7z"/></svg>;
  }

  if (code === 'ae') {
    return <svg {...sharedProps} aria-label="علم الإمارات"><path fill="#f00" d="M0 0h7.5v20H0z"/><path fill="#00732f" d="M7.5 0H30v6.67H7.5z"/><path fill="#fff" d="M7.5 6.67H30v6.66H7.5z"/><path fill="#000" d="M7.5 13.33H30V20H7.5z"/></svg>;
  }

  if (code === 'en') {
    return <svg {...sharedProps} aria-label="علم المملكة المتحدة"><path fill="#012169" d="M0 0h30v20H0z"/><path stroke="#fff" strokeWidth="4" d="m0 0 30 20m0-20L0 20"/><path stroke="#c8102e" strokeWidth="1.7" d="m0 0 30 20m0-20L0 20"/><path fill="#fff" d="M12 0h6v20h-6zM0 7h30v6H0z"/><path fill="#c8102e" d="M13 0h4v20h-4zM0 8h30v4H0z"/></svg>;
  }

  if (code === 'fr') {
    return <svg {...sharedProps} aria-label="علم فرنسا"><path fill="#002654" d="M0 0h10v20H0z"/><path fill="#fff" d="M10 0h10v20H10z"/><path fill="#ed2939" d="M20 0h10v20H20z"/></svg>;
  }

  if (code === 'it') {
    return <svg {...sharedProps} aria-label="علم إيطاليا"><path fill="#009246" d="M0 0h10v20H0z"/><path fill="#fff" d="M10 0h10v20H10z"/><path fill="#ce2b37" d="M20 0h10v20H20z"/></svg>;
  }

  return <svg {...sharedProps} aria-label="علم ألمانيا"><path fill="#000" d="M0 0h30v6.67H0z"/><path fill="#dd0000" d="M0 6.67h30v6.66H0z"/><path fill="#ffce00" d="M0 13.33h30V20H0z"/></svg>;
}
