export type Language = 'ar' | 'en' | 'fr' | 'it' | 'de';
export type Currency = 'EGP' | 'SAR' | 'AED' | 'USD' | 'EUR';

export const languages: { code: Language; label: string }[] = [
  { code: 'ar', label: 'العربية' }, { code: 'en', label: 'English' },
  { code: 'fr', label: 'Français' }, { code: 'it', label: 'Italiano' },
  { code: 'de', label: 'Deutsch' },
];

export const modules = [
  { id: 'finance', title: 'الحسابات والمالية', titleEn: 'Finance', code: 'GL / 01', intro: 'حوّل كل حركة تشغيلية إلى رؤية مالية دقيقة، من القيد الأول حتى القوائم الختامية.', points: ['شجرة حسابات مرنة ومراكز تكلفة', 'قيود يومية آلية وتسويات بنكية', 'ميزانية وأرباح وتدفقات نقدية لحظية', 'إدارة الأصول والإهلاك'], metric: '12.8%', metricLabel: 'تحسن متوسط في هامش الربح', media: { type: 'image' as const, src: '/screenshots/finance.png', alt: 'شاشة الحسابات والمالية في RedERP' } },
  { id: 'inventory', title: 'المخزون والمستودعات', titleEn: 'Inventory', code: 'INV / 02', intro: 'اعرف مكان كل صنف وقيمته وحركته، حتى مع تعدد الفروع والمستودعات.', points: ['تتبع Serial Numbers وBatches', 'جرد وتحويلات متعددة المستودعات', 'تقييم وتحديث لحظي للأرصدة', 'تنبيهات ذكية لإعادة الطلب'], metric: '99.4%', metricLabel: 'دقة متوقعة في بيانات المخزون', media: { type: 'image' as const, src: '/screenshots/inventory.png', alt: 'شاشة المخزون والمستودعات في RedERP' } },
  { id: 'sales', title: 'المبيعات والفوترة', titleEn: 'Sales', code: 'SLS / 03', intro: 'دورة بيع واحدة من عرض السعر إلى التحصيل، متصلة بالمخزون والحسابات.', points: ['عروض أسعار وأوامر بيع وفواتير', 'تسعير وخصومات وضرائب متعددة', 'عمولات مرتبطة بالتحصيل', 'تكامل مع الفاتورة الإلكترونية'], metric: '3.2×', metricLabel: 'سرعة أكبر في إغلاق دورة البيع', media: { type: 'image' as const, src: '/screenshots/sales.png', alt: 'شاشة المبيعات والفوترة في RedERP' } },
  { id: 'manufacturing', title: 'التصنيع والإنتاج', titleEn: 'Manufacturing', code: 'MFG / 04', intro: 'خطط الإنتاج والمواد والسعة ضمن صورة واحدة تعكس التكلفة الحقيقية.', points: ['قوائم مواد BOM متعددة المستويات', 'أوامر عمل ومحطات إنتاج', 'تخطيط السعة والموارد', 'تكلفة شاملة للمواد والعمل والتشغيل'], metric: '24/7', metricLabel: 'رؤية مستمرة لحالة خطوط الإنتاج', media: { type: 'image' as const, src: '/screenshots/manufacturing.png', alt: 'شاشة التصنيع والإنتاج في RedERP' } },
  { id: 'crm', title: 'العملاء والمشاريع', titleEn: 'CRM & Projects', code: 'CRM / 05', intro: 'اربط الفرص والمهام والميزانيات والفوترة في سياق واحد يفهمه فريقك.', points: ['Leads ومسارات بيع قابلة للقياس', 'مهام وجداول زمنية ومخططات Gantt', 'تكلفة فعلية مقابل الميزانية', 'فواتير مرتبطة بنسبة الإنجاز'], metric: '360°', metricLabel: 'صورة موحدة للعميل والمشروع', media: { type: 'image' as const, src: '/screenshots/crm.png', alt: 'شاشة العملاء والمشاريع في RedERP' } },
  { id: 'purchasing', title: 'المشتريات والموردون', titleEn: 'Purchasing', code: 'BUY / 06', intro: 'نظم طلبات الشراء ومقارنة عروض الموردين والاستلام والفوترة في دورة قابلة للمراجعة.', points: ['طلبات احتياج بناء على المخزون', 'طلبات عروض أسعار RFQ ومقارنة الموردين', 'اعتمادات شراء متعددة المستويات', 'تقييم المورد ومطابقة الاستلام بالفاتورة'], metric: '', metricLabel: '', media: { type: 'image' as const, src: '/screenshots/purchasing.png', alt: 'شاشة المشتريات والموردون في RedERP' } },
  { id: 'projects', title: 'إدارة المشاريع', titleEn: 'Projects', code: 'PRJ / 07', intro: 'اربط المهام والموارد والميزانية والتكلفة الفعلية ونسبة الإنجاز.', points: ['مهام موزعة على فرق العمل', 'جداول زمنية ومخططات Gantt', 'ميزانية تقديرية مقابل تكلفة فعلية', 'فوترة مرتبطة بإنجاز المشروع'], metric: '', metricLabel: '', media: { type: 'image' as const, src: '/screenshots/projects.png', alt: 'شاشة إدارة المشاريع في RedERP' } },
  { id: 'pos', title: 'نقاط البيع', titleEn: 'Point of Sale', code: 'POS / 08', intro: 'دورة بيع سريعة للكاشير متصلة بالمخزون والخزينة والحسابات.', points: ['واجهة سريعة لنقاط البيع', 'إدارة الورديات والمرتجعات', 'تعدد طرق الدفع', 'تشغيل دون اتصال ومزامنة وفق الإعداد المتفق عليه'], metric: '', metricLabel: '', media: { type: 'image' as const, src: '/screenshots/pos.png', alt: 'شاشة نقاط البيع في RedERP' } },
  { id: 'quality', title: 'إدارة الجودة', titleEn: 'Quality', code: 'QMS / 09', intro: 'راجع جودة المواد والمنتجات وتابع حالات عدم المطابقة.', points: ['معايير وإجراءات فحص واضحة', 'فحص استلام المواد وتسليم المنتجات', 'متابعة قبول ورفض توريدات الموردين', 'تسجيل حالات عدم المطابقة والإجراءات'], metric: '', metricLabel: '', media: { type: 'image' as const, src: '/screenshots/quality.png', alt: 'شاشة إدارة الجودة في RedERP' } },
];


export const copy = {
  ar: { nav: ['النظام', 'القطاعات', 'الأسعار'], docs: 'الوثائق', blog: 'المدونة', demo: 'احجز استشارتك المجانية', kicker: 'منصة تشغيل واحدة. قرار أوضح.', hero: 'نظام تخطيط موارد المؤسسات الشامل لرقمنة أعمالك بالكامل', sub: 'أدر عملياتك المالية، والمخزنية، والتصنيعية، والبيعية من منصة واحدة متكاملة. يمنحك REDERP تحكما مطلقا في بياناتك ويسرع اتخاذ القرار.', explore: 'استكشف النظام', signal: 'النظام الآن', live: 'يعمل بكفاءة', sync: 'آخر مزامنة', now: 'الآن', valueTitle: 'منصة واحدة، إمكانيات لا حصر لها', valueText: 'تخلص من تشتت البيانات بين الأنظمة المنفصلة وملفات الجداول. بيئة عمل موحدة تربط أقسام شركتك لحظيا، وتمنح الإدارة رؤية واضحة للأداء من أي مكان.', modulesTitle: 'إدارة شاملة تغطي كافة احتياجات مؤسستك', modulesSub: 'اختر مسار العمل لترى كيف يحوّل REDERP البيانات المتفرقة إلى قرار واحد قابل للتنفيذ.', industriesTitle: 'حلول تتكيف مع طبيعة قطاعك', industriesText: 'من خط الإنتاج إلى نقطة البيع، تتغير التفاصيل وتبقى البيانات مترابطة.', advantagesTitle: 'بنية تحتية صلبة لنمو مستدام', pricingTitle: 'سعر واضح يبدأ مع حجمك', pricingText: 'اختر العملة المناسبة لبلدك. الأسعار المعروضة شهرية ولا تشمل رسوم التهيئة أو الضرائب المحلية.', month: 'شهريا', choose: 'ابدأ المحادثة', custom: 'حسب احتياجك', recommended: 'الأكثر ملاءمة للنمو', ctaTitle: 'جاهز للانتقال بشركتك إلى مستوى جديد؟', ctaText: 'تحدث مع فريق يفهم التشغيل والمحاسبة قبل أن يتحدث عن البرمجيات.', contact: 'تواصل مع فريق المبيعات', footer: 'منصة أعمال متكاملة تساعد الشركات على إدارة عملياتها والنمو بثبات.', currency: 'العملة', language: 'اللغة', menu: 'فتح القائمة', close: 'إغلاق القائمة' },
  en: { nav: ['Platform', 'Industries', 'Pricing'], docs: 'Docs', blog: 'Blog', demo: 'Book a free consultation', kicker: 'One operating system. Clearer decisions.', hero: 'The complete ERP platform for your digital operation', sub: 'Run finance, inventory, manufacturing and sales from one connected platform. REDERP gives you control of your data and faster decisions.', explore: 'Explore the platform', signal: 'System status', live: 'Operating smoothly', sync: 'Last sync', now: 'Now', valueTitle: 'One platform. Limitless possibilities.', valueText: 'Replace disconnected systems and spreadsheets with a live operating environment that connects every team and gives leadership one reliable view.', modulesTitle: 'Complete control across your operation', modulesSub: 'Choose a workflow to see how REDERP turns scattered data into one actionable decision.', industriesTitle: 'Built to adapt to your industry', industriesText: 'From the production line to the point of sale, every detail stays connected.', advantagesTitle: 'Solid infrastructure for sustainable growth', pricingTitle: 'Clear pricing that grows with you', pricingText: 'Choose the currency for your market. Prices are monthly and exclude setup fees and local taxes.', month: 'monthly', choose: 'Start a conversation', custom: 'Custom', recommended: 'Best for growth', ctaTitle: 'Ready to move your business forward?', ctaText: 'Talk to a team that understands operations and accounting before software.', contact: 'Talk to sales', footer: 'An integrated business platform built for reliable growth.', currency: 'Currency', language: 'Language', menu: 'Open menu', close: 'Close menu' },
  fr: { nav: ['Plateforme', 'Secteurs', 'Tarifs'], docs: 'Documentation', blog: 'Blog', demo: 'Réserver une consultation gratuite', kicker: 'Une plateforme. Des décisions plus claires.', hero: 'La plateforme ERP complète pour numériser votre activité', sub: 'Pilotez finances, stocks, production et ventes depuis une plateforme connectée. REDERP vous rend le contrôle de vos données.', explore: 'Découvrir la plateforme', signal: 'État du système', live: 'Fonctionnement optimal', sync: 'Dernière synchro', now: 'Maintenant', valueTitle: 'Une plateforme, des possibilités sans limite', valueText: 'Remplacez les outils dispersés par un environnement unifié qui relie chaque équipe et offre une vision fiable en temps réel.', modulesTitle: 'Un contrôle complet de vos opérations', modulesSub: 'Choisissez un flux pour voir comment REDERP transforme les données en décisions.', industriesTitle: 'Une solution adaptée à votre secteur', industriesText: 'De la production au point de vente, chaque détail reste connecté.', advantagesTitle: 'Une infrastructure solide pour grandir', pricingTitle: 'Un tarif clair qui évolue avec vous', pricingText: 'Choisissez la devise de votre marché. Tarifs mensuels hors configuration et taxes locales.', month: 'par mois', choose: 'Nous contacter', custom: 'Sur mesure', recommended: 'Idéal pour grandir', ctaTitle: 'Prêt à faire évoluer votre entreprise ?', ctaText: 'Parlez à une équipe qui comprend vos opérations avant la technologie.', contact: 'Contacter les ventes', footer: 'Une plateforme de gestion intégrée conçue pour une croissance fiable.', currency: 'Devise', language: 'Langue', menu: 'Ouvrir le menu', close: 'Fermer le menu' },
  it: { nav: ['Piattaforma', 'Settori', 'Prezzi'], docs: 'Documentazione', blog: 'Blog', demo: 'Prenota una consulenza gratuita', kicker: 'Una piattaforma. Decisioni più chiare.', hero: 'La piattaforma ERP completa per digitalizzare la tua azienda', sub: 'Gestisci finanza, magazzino, produzione e vendite da un’unica piattaforma connessa. REDERP ti dà il pieno controllo dei dati.', explore: 'Esplora la piattaforma', signal: 'Stato sistema', live: 'Operativo', sync: 'Ultima sincronizzazione', now: 'Adesso', valueTitle: 'Una piattaforma, possibilità infinite', valueText: 'Sostituisci sistemi separati e fogli di calcolo con un ambiente unificato che collega ogni reparto in tempo reale.', modulesTitle: 'Controllo completo delle operazioni', modulesSub: 'Scegli un flusso e scopri come REDERP trasforma i dati in decisioni concrete.', industriesTitle: 'Soluzioni adatte al tuo settore', industriesText: 'Dalla produzione al punto vendita, ogni dettaglio rimane connesso.', advantagesTitle: 'Infrastruttura solida per una crescita sostenibile', pricingTitle: 'Prezzi chiari che crescono con te', pricingText: 'Scegli la valuta del tuo mercato. Prezzi mensili, configurazione e imposte escluse.', month: 'al mese', choose: 'Parliamone', custom: 'Su misura', recommended: 'Ideale per crescere', ctaTitle: 'Pronto a far crescere la tua azienda?', ctaText: 'Parla con un team che comprende i processi prima del software.', contact: 'Contatta le vendite', footer: 'Una piattaforma aziendale integrata progettata per una crescita affidabile.', currency: 'Valuta', language: 'Lingua', menu: 'Apri menu', close: 'Chiudi menu' },
  de: { nav: ['Plattform', 'Branchen', 'Preise'], docs: 'Dokumentation', blog: 'Blog', demo: 'Kostenlose Beratung buchen', kicker: 'Eine Plattform. Klarere Entscheidungen.', hero: 'Die vollständige ERP-Plattform für Ihr digitales Unternehmen', sub: 'Steuern Sie Finanzen, Lager, Produktion und Vertrieb über eine vernetzte Plattform. REDERP gibt Ihnen volle Kontrolle über Ihre Daten.', explore: 'Plattform entdecken', signal: 'Systemstatus', live: 'Läuft reibungslos', sync: 'Letzte Synchronisierung', now: 'Jetzt', valueTitle: 'Eine Plattform. Unbegrenzte Möglichkeiten.', valueText: 'Ersetzen Sie getrennte Systeme und Tabellen durch eine einheitliche Umgebung, die alle Teams in Echtzeit verbindet.', modulesTitle: 'Vollständige Kontrolle über Ihre Abläufe', modulesSub: 'Wählen Sie einen Bereich und sehen Sie, wie REDERP Daten in Entscheidungen verwandelt.', industriesTitle: 'Lösungen für Ihre Branche', industriesText: 'Von der Produktion bis zum Verkaufspunkt bleiben alle Details verbunden.', advantagesTitle: 'Solide Infrastruktur für nachhaltiges Wachstum', pricingTitle: 'Klare Preise, die mitwachsen', pricingText: 'Wählen Sie Ihre Währung. Monatliche Preise ohne Einrichtung und lokale Steuern.', month: 'monatlich', choose: 'Gespräch starten', custom: 'Individuell', recommended: 'Ideal für Wachstum', ctaTitle: 'Bereit für den nächsten Schritt?', ctaText: 'Sprechen Sie mit einem Team, das Abläufe versteht, bevor es über Software spricht.', contact: 'Vertrieb kontaktieren', footer: 'Eine integrierte Unternehmensplattform für zuverlässiges Wachstum.', currency: 'Währung', language: 'Sprache', menu: 'Menü öffnen', close: 'Menü schließen' },
};

export const industries = ['التصنيع', 'التجارة والتوزيع', 'الهندسة والمقاولات', 'الرعاية الصحية', 'الخدمات المهنية', 'التجزئة ونقاط البيع', 'التجارة الإلكترونية', 'التعليم', 'الخدمات المالية', 'المنظمات غير الربحية'];
export const advantages = [
  ['قابلية تخصيص حقيقية', 'حقول وواجهات ومسارات عمل تتبع سياسة شركتك، من دون أن يتحول النظام إلى مشروع برمجي مغلق.'],
  ['تكامل مفتوح', 'واجهات API لربط البوابات الحكومية والدفع وتطبيقات الطرف الثالث بثبات ووضوح.'],
  ['استقلالية البيانات', 'بنية مرنة تمنحك السيطرة على بياناتك وخيارات الاستضافة والتوسع.'],
  ['أمان على مستوى التفاصيل', 'صلاحيات دقيقة على مستوى الشاشة والحقل والدور الوظيفي لحماية المعلومات الحساسة.'],
];

export const implementationSteps = [
  ['فهم دورة العمل', 'نحلل الحسابات والمخزون والمبيعات والصلاحيات ونحدد نقاط التعطيل قبل لمس النظام.'],
  ['تصميم الحل', 'نحوّل العمليات الفعلية إلى وحدات RedERP ومسارات اعتماد وتقارير واضحة.'],
  ['التهيئة والتخصيص', 'نجهز الشركات والفروع والضرائب والنماذج بما يناسب نشاطك من دون تعقيد زائد.'],
  ['نقل البيانات والتكامل', 'ننظف البيانات وننقل الأرصدة والعملاء والأصناف ونربط الخدمات الخارجية المطلوبة.'],
  ['التدريب والتشغيل التجريبي', 'ندرب الفرق على سيناريوهات العمل اليومية ونختبر الدورة كاملة قبل الإطلاق.'],
  ['الإطلاق والدعم', 'نتابع الأداء بعد التشغيل ونطوّر التقارير والتكاملات مع نمو أعمالك.'],
];

export const faqs = [
  ['هل يدعم RedERP الفاتورة الإلكترونية المصرية؟', 'يمكن تهيئة RedERP للتكامل مع متطلبات مصلحة الضرائب المصرية ETA، بما يشمل الفاتورة والإيصال الإلكتروني وإدارة الضرائب حسب نطاق المشروع.'],
  ['هل يناسب الشركات الصغيرة والمتوسطة؟', 'نعم. يمكنك البدء بالوحدات الأساسية وعدد محدود من المستخدمين، ثم إضافة الفروع والوحدات والتكاملات مع نمو الشركة.'],
  ['هل يمكن إدارة عدة فروع ومستودعات؟', 'يدعم النظام تعدد الشركات والفروع والمستودعات والعملات مع تقارير مجمعة أو منفصلة وصلاحيات دقيقة لكل فريق.'],
  ['هل يمكن تخصيص النظام حسب نشاط الشركة؟', 'يمكن تخصيص الحقول والنماذج ومسارات الاعتماد والتقارير، بالإضافة إلى بناء تكاملات API عند الحاجة.'],
  ['كم يستغرق التنفيذ؟', 'تختلف المدة حسب حجم البيانات والوحدات والتكاملات. بعد جلسة تحليل أولية نقدم نطاقا وجدولا واضحين للتنفيذ.'],
];

export const comparisons = [
  ['الملكية والمصدر', 'ملكية واضحة وتحكم كامل', 'ترخيص مغلق وارتباط بالمورد'],
  ['التخصيص', 'مرن على مستوى النماذج والمسارات', 'محدود أو مرتفع التكلفة'],
  ['الفروع والمستودعات', 'مدمجة ضمن دورة تشغيل واحدة', 'قد تحتاج إضافات منفصلة'],
  ['التوسع', 'إضافة وحدات ومستخدمين تدريجيا', 'تكلفة متزايدة مع كل توسع'],
  ['التكامل', 'واجهات API مرنة وقابلة للتوسع', 'يعتمد على المنتج والترخيص'],
];

export const servicePromises = [
  ['دعم فني بخطط مرنة', 'خدمة فنية مدفوعة بخطط مستقلة ومستويات استجابة تناسب طبيعة التشغيل وحساسية كل قطاع.'],
  ['تدريب شامل', 'نساعد فريقك على إتقان RedERP بالكامل لضمان نجاح التطبيق والاستفادة من كل وحدة.'],
  ['تخصيص مرن', 'حلول قابلة للتخصيص لتناسب طبيعة عملك وسياساتك وأهداف النمو الخاصة بمؤسستك.'],
  ['استضافة آمنة', 'استضافة سحابية موثوقة مع خيارات تشغيل تناسب متطلبات الأمان واستمرارية الأعمال.'],
  ['صيانة وتحديثات مجانية', 'صيانة النظام وتحديثاته الدورية متاحة مجانا طوال فترة الاشتراك للحفاظ على الأداء والاستقرار.'],
  ['تكامل الأنظمة', 'ربط RedERP مع أنظمتك الحالية لتعمل البيانات والعمليات في مسار واحد متزامن.'],
];

export const connectedProducts = [
  ['تطبيق RedERP للهاتف', 'إشعارات ذكية للمهام المهمة، ومتابعة لحظية للطلبات، وتزامن فوري مع النظام الرئيسي بواجهة عربية واضحة.'],
  ['بوابة التجارة الإلكترونية', 'ربط طلبات المتجر بالمبيعات والمخزون والعملاء لتحديث الكميات وحالة الطلب والتحصيل من مكان واحد.'],
  ['التكاملات المؤسسية', 'إدارة مركزية تربط أدوات الدفع والشحن والمنصات الحكومية والخدمات الخارجية عبر واجهات تكامل مرنة.'],
];

export const insights = [
  ['تنفيذ نظام ERP من دون تعطيل التشغيل', 'أفضل الممارسات من تحليل العمليات وتنظيف البيانات إلى التدريب والمتابعة بعد الإطلاق.'],
  ['كيف تختار نظام إدارة يناسب نمو شركتك؟', 'دليل عملي لمقارنة التكلفة والمرونة والتخصيص وسهولة الاستخدام قبل اتخاذ القرار.'],
  ['ما الذي يحدد تكلفة مشروع RedERP؟', 'تعرف على أثر عدد المستخدمين والوحدات والتكاملات ونقل البيانات على نطاق التنفيذ.'],
];

export const v16Features = [
  {
    code: 'FIN / V16', title: 'المالية والتقارير', en: 'Finance',
    intro: 'رؤية مالية أكثر مرونة للمجموعات متعددة الشركات والفروع، مع أدوات أدق لبناء التقارير وربط التكلفة بالمخزون.',
    features: [
      ['Custom Financial Reports', 'تقارير أرباح وخسائر وميزانيات قابلة للتخصيص وإعادة الاستخدام.'],
      ['Purchase Expense Booking', 'ربط مصروفات الشراء بالمخزون والحسابات لتحسين تكلفة البضاعة.'],
      ['Consolidated Trial Balance', 'تجميع البيانات المالية بين الشركات والفروع في ميزان مراجعة موحد.'],
    ],
  },
  {
    code: 'MFG / V16', title: 'التصنيع والإمداد', en: 'Manufacturing',
    intro: 'تخطيط أوضح للمواد والإنتاج، وتتبع أدق للحركة والتكاليف من المادة الخام حتى المنتج النهائي.',
    features: [
      ['Material Requirements Planning', 'تحديد الاحتياجات والكميات وأوامر الشراء والإنتاج حسب الطلب الفعلي.'],
      ['Serial & Batch Traceability', 'تتبع كامل للسيريال والدفعات لتحسين الجودة وتحليل حركة المنتجات.'],
      ['Subcontracting & Landed Cost', 'إدارة التصنيع الخارجي وتوزيع التكاليف الإضافية على المنتج بدقة.'],
    ],
  },
  {
    code: 'CRM / V16', title: 'المبيعات والعملاء', en: 'Sales & CRM',
    intro: 'مسار أبسط لمتابعة فرص البيع والعملاء وعروض الأسعار، مع بيانات تشغيلية ومالية في نفس السياق.',
    features: [
      ['CRM Dashboard', 'متابعة الفرص ومعدلات التحويل وأنشطة فريق المبيعات من لوحة موحدة.'],
      ['Sales Cycle', 'تحسين الانتقال من الفرصة إلى عرض السعر والطلب والفاتورة والتحصيل.'],
      ['Faster POS', 'أداء أكثر سرعة واستقرارا لنقاط البيع والفروع ذات الحركة اليومية المرتفعة.'],
    ],
  },
  {
    code: 'HR / V16', title: 'الموظفون والموارد البشرية', en: 'People',
    intro: 'تجربة يومية منظمة للموظف والمدير، من الحضور والإجازات حتى الأهداف وتقييم الكفاءة.',
    features: [
      ['Employee Dashboard', 'لوحة موحدة للطلبات والمهام والحضور والمعلومات اليومية.'],
      ['Attendance & Leave', 'طلبات إجازة وسجلات حضور ومسارات موافقة أكثر مرونة.'],
      ['Performance Reviews', 'متابعة الأهداف وتقييم الأداء وتحليل الكفاءات بصورة أوضح.'],
    ],
  },
];
export const priceMap: Record<Currency, { starter: number; growth: number; locale: string }> = {
  EGP: { starter: 1490, growth: 3990, locale: 'ar-EG' }, SAR: { starter: 119, growth: 319, locale: 'ar-SA' }, AED: { starter: 115, growth: 310, locale: 'ar-AE' }, USD: { starter: 29, growth: 79, locale: 'en-US' }, EUR: { starter: 27, growth: 73, locale: 'de-DE' },
};

