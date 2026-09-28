export function marketAlternates(country: string, language = "ar") {
  return {
    canonical: language === "ar" ? `/${country}` : `/${country}/${language}`,
    languages: {
      ar: `/${country}`,
      en: `/${country}/en`,
      fr: `/${country}/fr`,
      it: `/${country}/it`,
      de: `/${country}/de`,
      "x-default": `/${country}`,
    },
  };
}
