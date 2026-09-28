export const blogLanguages = ["ar", "en", "fr", "it", "de"] as const;
export type BlogLanguage = typeof blogLanguages[number];
export function isBlogLanguage(value: string): value is BlogLanguage { return (blogLanguages as readonly string[]).includes(value); }
export function blogPath(language: BlogLanguage, slug?: string) { return `/blog${language === "ar" ? "" : `/${language}`}${slug ? `/${slug}` : ""}`; }
export const blogLocale = { ar: "ar_EG", en: "en_US", fr: "fr_FR", it: "it_IT", de: "de_DE" };
export function blogAlternates(language: BlogLanguage, slug?: string) {
  return { canonical: blogPath(language, slug), languages: Object.fromEntries([...blogLanguages.map((locale) => [locale, blogPath(locale, slug)]), ["x-default", blogPath("ar", slug)]]) };
}
const rows = `
تابع جديد لحظة.|Follow Lahza updates.|Suivez les actualités de Lahza.|Segui le novità di Lahza.|Neuigkeiten zu Lahza verfolgen.
Coming soon على Google Play وApp Store. سننشر روابط التحميل الرسمية عند توفرها.|Coming soon to Google Play and the App Store. Official download links will be published when available.|Bientôt sur Google Play et l’App Store. Les liens officiels seront publiés dès leur disponibilité.|Presto su Google Play e App Store. Pubblicheremo i link ufficiali quando saranno disponibili.|Bald bei Google Play und im App Store. Offizielle Downloadlinks werden veröffentlicht, sobald sie verfügbar sind.
استكشف تطبيقات RED|Explore RED applications|Découvrir les applications RED|Esplora le applicazioni RED|RED-Anwendungen entdecken
مجلة RedERP|RedERP Journal|Le journal RedERP|Rivista RedERP|RedERP-Magazin
الرئيسية|Home|Accueil|Home|Startseite
المجلة|Journal|Journal|Rivista|Magazin
المقالات|Articles|Articles|Articoli|Artikel
دليل المستخدم|User guide|Guide utilisateur|Guida utente|Benutzerhandbuch
التنقل في المجلة|Journal navigation|Navigation du journal|Navigazione rivista|Magazinnavigation
معرفة تتحول إلى تشغيل أفضل.|Knowledge for better operations.|Des connaissances pour mieux gérer.|Conoscenza per operazioni migliori.|Wissen für bessere Abläufe.
Red Technology — حلول ERP وإدارة الأعمال.|Red Technology — ERP and business solutions.|Red Technology — solutions ERP et gestion d'entreprise.|Red Technology — soluzioni ERP e gestione aziendale.|Red Technology — ERP- und Geschäftslösungen.
احجز استشارة مجانية|Book a free consultation|Réserver une consultation gratuite|Prenota una consulenza gratuita|Kostenlose Beratung buchen
احجز نسخة تجريبية|Book a free consultation|Réserver une consultation gratuite|Prenota una consulenza gratuita|Kostenlose Beratung buchen
روابط المجلة|Journal links|Liens du journal|Link della rivista|Magazinlinks
كل المقالات|All articles|Tous les articles|Tutti gli articoli|Alle Artikel
الباقات والأسعار|Plans and pricing|Forfaits et tarifs|Piani e prezzi|Tarife und Preise
خلاصة RSS|RSS feed|Flux RSS|Feed RSS|RSS-Feed
© 2026 Red Technology. RedERP مبني على ERPNext.|© 2026 Red Technology. RedERP is built on ERPNext.|© 2026 Red Technology. RedERP repose sur ERPNext.|© 2026 Red Technology. RedERP è basato su ERPNext.|© 2026 Red Technology. RedERP basiert auf ERPNext.
مجلة RedERP للأعمال|RedERP Business Journal|Journal d'entreprise RedERP|Rivista aziendale RedERP|RedERP-Wirtschaftsmagazin
افهم عملياتك.|Understand your operations.|Comprenez vos opérations.|Comprendi le tue operazioni.|Verstehen Sie Ihre Abläufe.
واتخذ القرار بثقة.|Make decisions with confidence.|Décidez en toute confiance.|Decidi con fiducia.|Entscheiden Sie mit Zuversicht.
أدلة عملية، مقارنات واضحة، ومعرفة محلية تساعدك على إدارة شركتك من أول مستند إلى آخر تقرير.|Practical guides, clear comparisons and local insights to manage your business from the first document to the final report.|Guides pratiques, comparaisons claires et connaissances locales pour gérer votre entreprise du premier document au dernier rapport.|Guide pratiche, confronti chiari e conoscenze locali per gestire l'azienda dal primo documento all'ultimo report.|Praxisleitfäden, klare Vergleiche und lokales Wissen für Ihr Unternehmen vom ersten Dokument bis zum letzten Bericht.
استكشف المكتبة|Explore the library|Explorer la bibliothèque|Esplora la biblioteca|Bibliothek entdecken
اختيار المحرر · مقارنات الأنظمة|Editor's pick · System comparisons|Choix de la rédaction · Comparaisons|Scelta editoriale · Confronti|Redaktionstipp · Systemvergleiche
ابدأ من احتياجات شركتك، لا من اسم البرنامج.|Start with your business needs, not the software name.|Partez de vos besoins, pas du nom du logiciel.|Parti dalle esigenze aziendali, non dal nome del software.|Beginnen Sie mit Ihren Anforderungen, nicht dem Softwarenamen.
هل تحتاج خطة تناسب شركتك؟|Need a plan for your business?|Besoin d'un plan pour votre entreprise ?|Serve un piano per la tua azienda?|Brauchen Sie einen Plan für Ihr Unternehmen?
ناقش دورة العمل مع فريق Red Technology. الاستشارات مجانية دائما.|Discuss your workflows with Red Technology. Consultations are always free.|Discutez de vos processus avec Red Technology. Les conseils sont toujours gratuits.|Parla dei tuoi processi con Red Technology. Le consulenze sono sempre gratuite.|Besprechen Sie Ihre Abläufe mit Red Technology. Beratung ist immer kostenlos.
المكتبة العملية|Practical library|Bibliothèque pratique|Biblioteca pratica|Praxisbibliothek
مقال|articles|articles|articoli|Artikel
ابحث في المكتبة|Search the library|Rechercher dans la bibliothèque|Cerca nella biblioteca|Bibliothek durchsuchen
ابحث بعنوان أو موضوع أو دولة…|Search a title, topic or country…|Recherchez un titre, sujet ou pays…|Cerca titolo, argomento o paese…|Titel, Thema oder Land suchen…
ترتيب المقالات|Sort articles|Trier les articles|Ordina gli articoli|Artikel sortieren
الأحدث أولا|Newest first|Les plus récents|Più recenti|Neueste zuerst
حسب العنوان|By title|Par titre|Per titolo|Nach Titel
تصنيف المقالات|Article categories|Catégories d'articles|Categorie articoli|Artikelkategorien
الكل|All|Tout|Tutti|Alle
دقائق قراءة|minutes to read|minutes de lecture|minuti di lettura|Minuten Lesezeit
لا توجد مقالات مطابقة|No matching articles|Aucun article correspondant|Nessun articolo corrispondente|Keine passenden Artikel
جرّب كلمة أبسط أو اعرض كل التصنيفات.|Try a simpler word or view all categories.|Essayez un mot plus simple ou toutes les catégories.|Prova una parola più semplice o tutte le categorie.|Versuchen Sie ein einfacheres Wort oder alle Kategorien.
عرض كل المقالات|Show all articles|Afficher tous les articles|Mostra tutti gli articoli|Alle Artikel anzeigen
صفحات المقالات|Article pages|Pages d'articles|Pagine articoli|Artikelseiten
السابق|Previous|Précédent|Precedente|Zurück
التالي|Next|Suivant|Successivo|Weiter
صفحة|Page|Page|Pagina|Seite
من|of|sur|di|von
مسار التصفح|Breadcrumbs|Fil d'Ariane|Percorso di navigazione|Brotkrumennavigation
فريق Red Technology|Red Technology team|Équipe Red Technology|Team Red Technology|Red-Technology-Team
في هذا المقال|In this article|Dans cet article|In questo articolo|In diesem Artikel
جدول المقارنة|Comparison table|Tableau comparatif|Tabella comparativa|Vergleichstabelle
جدول المقارنة قبل التعاقد|Comparison before signing|Comparaison avant engagement|Confronto prima dell'accordo|Vergleich vor Vertragsabschluss
المصادر الرسمية|Official sources|Sources officielles|Fonti ufficiali|Offizielle Quellen
جدول مقارنة قابل للتمرير|Scrollable comparison table|Tableau comparatif défilant|Tabella comparativa scorrevole|Scrollbare Vergleichstabelle
المعيار|Criterion|Critère|Criterio|Kriterium
النظام المقارن|Compared system|Système comparé|Sistema confrontato|Vergleichssystem
راجع المصدر الحالي قبل اعتماد متطلبات ضريبية أو شراء خطة. لا تمثل المقارنة اعتمادا أو شراكة مع الجهات المذكورة.|Check current official sources before adopting tax requirements or buying a plan. Comparisons do not imply endorsement or partnership.|Consultez les sources actuelles avant toute décision fiscale ou achat. Les comparaisons n'impliquent ni agrément ni partenariat.|Consulta le fonti attuali prima di decisioni fiscali o acquisti. I confronti non implicano approvazioni o partnership.|Prüfen Sie aktuelle Quellen vor Steuerentscheidungen oder Käufen. Vergleiche bedeuten keine Anerkennung oder Partnerschaft.
حوّل المعرفة إلى تجربة عملية.|Turn knowledge into hands-on experience.|Transformez le savoir en expérience pratique.|Trasforma la conoscenza in esperienza pratica.|Wissen in praktische Erfahrung umsetzen.
استشارة مجانية، وعرض للنظام على سيناريو قريب من نشاط شركتك قبل الالتزام.|Free consultation and a system demonstration tailored to your business before committing.|Conseil gratuit et démonstration adaptée à votre activité avant engagement.|Consulenza gratuita e dimostrazione adatta alla tua attività prima di impegnarti.|Kostenlose Beratung und eine passende Systemvorführung vor einer Verpflichtung.
أكمل القراءة|Keep reading|Poursuivre la lecture|Continua a leggere|Weiterlesen
تم نسخ الرابط|Link copied|Lien copié|Link copiato|Link kopiert
نسخ رابط المقال|Copy article link|Copier le lien|Copia il link|Artikellink kopieren
طباعة المقال|Print article|Imprimer l'article|Stampa articolo|Artikel drucken
الرابط جاهز للمشاركة|Link ready to share|Lien prêt à partager|Link pronto da condividere|Link zum Teilen bereit
`.trim();
const labels = Object.fromEntries(rows.split("\n").map((row) => { const [key, ...values] = row.split("|"); return [key, values]; }));
export function blogText(language: BlogLanguage) { return (text: string): string => {
  if (language === "ar") return text;
  return labels[text.replace(/\s+/g, " ").trim()]?.[blogLanguages.indexOf(language) - 1] ?? text;
}; }
export function blogDate(date: string, language: BlogLanguage) { return new Intl.DateTimeFormat(language, { dateStyle: "long", timeZone: "UTC" }).format(new Date(`${date}T12:00:00Z`)); }
