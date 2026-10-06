"use client";

import { useState } from "react";
import Link from "next/link";
import { policyLinks } from "@/lib/policies";

type Lang = "ar" | "en" | "fr" | "de" | "it";

type Content = {
  badge: string;
  appTitle: string;
  developer: string;
  mainHeading: string;
  subHeading: string;
  emailLabel: string;
  emailAddress: string;
  timeframeLabel: string;
  timeframeValue: string;
  copyBtn: string;
  copiedBtn: string;
  mailBtn: string;
  permanentWarningTitle: string;
  permanentWarningText: string;
  stepsTitle: string;
  stepsDesc: string;
  steps: { num: string; title: string; text: string }[];
  dataDeletedTitle: string;
  dataDeletedDesc: string;
  dataDeletedList: { title: string; desc: string }[];
  retentionTitle: string;
  retentionText: string;
  blogPromoTitle: string;
  blogPromoText: string;
  blogPromoBtn: string;
  quickInfoApp: string;
  quickInfoDeveloper: string;
  quickInfoProcessing: string;
  quickInfoMethod: string;
};

const contentMap: Record<Lang, Content> = {
  ar: {
    badge: "سياسة أمان البيانات وحذف الحساب — Google Play",
    appTitle: "تطبيق لحظة - فواتير ومبيعات (Lahza)",
    developer: "Red Technology · Mohamed Hamed (@m7amedenho)",
    mainHeading: "طلب حذف حساب وبيانات تطبيق لحظة",
    subHeading:
      "الدليل والنموذج الرسمي لطلب الحذف الدائم والنهائي لحسابك وكافة البيانات المرتبطة به وفق سياسات أمان وخصوصية البيانات في متجر Google Play.",
    emailLabel: "البريد المعتمد لتلقي الطلبات:",
    emailAddress: "m7amedenho@hotmail.com",
    timeframeLabel: "المدة الزمنية لمعالجة الحذف:",
    timeframeValue: "يومان عمل (خلال 48 ساعة كحد أقصى)",
    copyBtn: "نسخ البريد الإلكتروني",
    copiedBtn: "تم نسخ البريد بنجاح!",
    mailBtn: "إرسال طلب الحذف عبر البريد الآن",
    permanentWarningTitle: "تحذير أمني وقانوني: البيانات المحذوفة لا يمكن استرجاعها نهائيًا",
    permanentWarningText:
      "يرجى الانتباه إلى أن عملية حذف الحساب والبيانات في تطبيق لحظة هي عملية قطعية ودائمة ولا رجعة فيها (Permanent & Irreversible). بمجرد اكتمال الحذف ومسح البيانات من خوادمنا، يتم إتلاف السجلات تماماً ولا يمكن بأي وسيلة تقنية استعادة الحساب أو استرجاع الفواتير السابقة، سجلات العملاء، أو حركات المخزون. يرجى حفظ وتصدير أي بيانات أو فواتير هامة قبل إرسال الطلب.",
    stepsTitle: "خطوات طلب حذف الحساب والتحقق من الهوية",
    stepsDesc:
      "لحماية أمان وسرية بياناتك التشغيلية ومنع أي طلبات حذف غير مصرح بها، نشترط التحقق من ملكية الحساب عبر البريد الإلكتروني المسجل:",
    steps: [
      {
        num: "01",
        title: "فتح البريد الإلكتروني المسجل",
        text: "افتح تطبيق البريد الإلكتروني الخاص بك من نفس عنوان البريد المُسجل به حسابك في تطبيق لحظة.",
      },
      {
        num: "02",
        title: "إرسال رسالة إلى m7amedenho@hotmail.com",
        text: "قم بإنشاء رسالة جديدة موجهة إلى البريد الرسمي المعتمد: m7amedenho@hotmail.com.",
      },
      {
        num: "03",
        title: "تحديد عنوان الرسالة وتفاصيل الحساب",
        text: "اكتب في عنوان الرسالة: «طلب حذف حساب تطبيق لحظة - Lahza Account Deletion»، واذكر في نص الرسالة اسم متجرك أو نشاطك المسجل ورقم الهاتف المرتبط إن وجد لتأكيد الملكية.",
      },
      {
        num: "04",
        title: "المعالجة والتأكيد خلال يومين عمل",
        text: "يقوم فريقنا بالتحقق من صحة الطلب ومحو الحساب والبيانات بالكامل من قواعد البيانات خلال 48 ساعة، وإرسال تأكيد رسمي بإتمام الحذف.",
      },
    ],
    dataDeletedTitle: "أنواع البيانات التي يتم مسحها وتدميرها نهائيًا",
    dataDeletedDesc:
      "يتم حذف كافة البيانات المرتبطة بحسابك بشكل جذري من خوادم وقواعد بيانات التطبيق، وتشمل:",
    dataDeletedList: [
      {
        title: "بيانات الاعتماد والمصادقة (Authentication)",
        desc: "البريد الإلكتروني، كلمات المرور المشفرة، ومعرفات تسجيل الدخول وجلسات الاستخدام.",
      },
      {
        title: "البيانات الشخصية والملف التعريفي (Profile)",
        desc: "الاسم الشخصي، رقم الهاتف، اسم المتجر أو الشركة، وأي بيانات اتصال مسجلة.",
      },
      {
        title: "سجلات الفواتير والعمليات المالية (Invoices & Sales)",
        desc: "كافة فواتير المبيعات، عروض الأسعار، سندات القبض والصرف، وحركات الخزينة والصندوق.",
      },
      {
        title: "قوائم المنتجات والمخزون (Catalog & Inventory)",
        desc: "سجل الأصناف، الأسعار، الباركود، التصنيفات، وأرصدة المخزون المسجلة.",
      },
      {
        title: "قوائم العملاء والموردين (Contacts & Ledger)",
        desc: "بيانات العملاء وأرقامهم، أرصدتهم السابقة، وحسابات الموردين.",
      },
      {
        title: "معرفات الأجهزة والتحليلات (Device IDs & Analytics)",
        desc: "معرفات الأجهزة (Device IDs)، رموز الإشعارات (Push Tokens)، ومعرفات الإعلانات.",
      },
    ],
    retentionTitle: "سياسة الاحتفاظ بالبيانات (Data Retention Policy)",
    retentionText:
      "تتبع Red Technology سياسة عدم الاحتفاظ بالبيانات (Zero Retention) بعد تنفيذ طلب الحذف؛ حيث لا يتم الاحتفاظ بأي نسخ احتياطية أو أرشيفية من بيانات الحساب بعد انقضاء مدة المعالجة (يومان عمل). يتم تفريغ ومحو كافة السجلات تماماً.",
    blogPromoTitle: "المقال الرسمي والتوثيق المعتمد",
    blogPromoText:
      "يمكنك قراءة الدليل الرسمي المفصل والمصاغ وفق اللوائح القانونية والتقنية في مجلة Red Technology.",
    blogPromoBtn: "قراءة مقال المدونة الرسمي",
    quickInfoApp: "تطبيق لحظة - فواتير ومبيعات",
    quickInfoDeveloper: "Red Technology (م. محمد حامد)",
    quickInfoProcessing: "يومان عمل (48 ساعة)",
    quickInfoMethod: "البريد الإلكتروني المسجل",
  },
  en: {
    badge: "Google Play Data Safety & Account Deletion Policy",
    appTitle: "Lahza - Invoices & Sales App",
    developer: "Red Technology · Mohamed Hamed (@m7amedenho)",
    mainHeading: "Request Account & Data Deletion for Lahza App",
    subHeading:
      "The official guide and procedure to request permanent deletion of your account and all associated data, in full compliance with Google Play Data Safety standards.",
    emailLabel: "Official Contact Email for Requests:",
    emailAddress: "m7amedenho@hotmail.com",
    timeframeLabel: "Processing Timeframe:",
    timeframeValue: "2 Business Days (Within 48 hours maximum)",
    copyBtn: "Copy Email Address",
    copiedBtn: "Email Copied Successfully!",
    mailBtn: "Send Deletion Email Request Now",
    permanentWarningTitle: "CRITICAL WARNING: Deleted Data Cannot Be Recovered",
    permanentWarningText:
      "Please note that account and data deletion for Lahza is strictly permanent and irreversible. Once processed, all database records, invoices, sales entries, stock catalog, and customer records are completely destroyed. There is no technical mechanism to restore your account or recover lost transactions. Ensure you export any required records before submitting your deletion request.",
    stepsTitle: "Step-by-Step Instructions & Identity Verification",
    stepsDesc:
      "To safeguard your operational business data from unauthorized or malicious deletion requests, we enforce strict email origin verification:",
    steps: [
      {
        num: "01",
        title: "Open Registered Email Client",
        text: "Access the exact email account you used to register within the Lahza mobile application.",
      },
      {
        num: "02",
        title: "Compose to m7amedenho@hotmail.com",
        text: "Create a new message addressed to our designated developer email: m7amedenho@hotmail.com.",
      },
      {
        num: "03",
        title: "Subject & Account Identification",
        text: "Set the subject to 'Lahza Account Deletion Request'. Include your registered email and your registered store/business name to verify ownership.",
      },
      {
        num: "04",
        title: "Processing & Confirmation Within 2 Days",
        text: "Our team will verify ownership, permanently erase all records from our database within 48 hours, and email you an official confirmation.",
      },
    ],
    dataDeletedTitle: "Types of Data Permanently Deleted",
    dataDeletedDesc:
      "Upon processing your request, the following categories of data are completely and permanently wiped out from our servers:",
    dataDeletedList: [
      {
        title: "Authentication & Credential Data",
        desc: "Registered email, hashed password, authentication tokens, and user ID.",
      },
      {
        title: "Personal & Business Profile Information",
        desc: "User name, contact phone number, company/store name, and profile settings.",
      },
      {
        title: "Sales Invoices & Financial Records",
        desc: "All issued invoices, quotes, receipts, cash logs, and transaction history.",
      },
      {
        title: "Product Catalog & Inventory Data",
        desc: "Item lists, prices, SKUs/barcodes, categories, and inventory stock balances.",
      },
      {
        title: "Customers & Suppliers Directory",
        desc: "Saved customer contacts, phone numbers, transaction histories, and vendor ledgers.",
      },
      {
        title: "Device Identifiers & Notification Tokens",
        desc: "Device IDs, Firebase push tokens, and advertising/analytics identifiers.",
      },
    ],
    retentionTitle: "Data Retention & Disposal Policy",
    retentionText:
      "Red Technology enforces a strict Zero Retention policy following account deletion. No archive copies or database backups of your personal and commercial data are retained after the 2-day processing period has concluded. All records are permanently eradicated.",
    blogPromoTitle: "Official Blog Documentation",
    blogPromoText:
      "Read our comprehensive official post detailing the legal and technical account deletion procedures in the Red Technology journal.",
    blogPromoBtn: "Read Official Blog Post",
    quickInfoApp: "Lahza - Invoices & Sales",
    quickInfoDeveloper: "Red Technology (Mohamed Hamed)",
    quickInfoProcessing: "2 Business Days (48 Hours)",
    quickInfoMethod: "Registered Email Address",
  },
  fr: {
    badge: "Sécurité des données et suppression de compte — Google Play",
    appTitle: "Application Lahza - Factures et Ventes",
    developer: "Red Technology · Mohamed Hamed (@m7amedenho)",
    mainHeading: "Demande de suppression de compte et données — Lahza",
    subHeading:
      "Procédure officielle pour demander la suppression définitive de votre compte et de toutes les données associées, conformément aux exigences de Google Play.",
    emailLabel: "E-mail officiel pour les demandes :",
    emailAddress: "m7amedenho@hotmail.com",
    timeframeLabel: "Délai de traitement :",
    timeframeValue: "2 jours ouvrables (maximum 48 heures)",
    copyBtn: "Copier l'adresse e-mail",
    copiedBtn: "E-mail copié avec succès !",
    mailBtn: "Envoyer la demande par e-mail",
    permanentWarningTitle: "AVERTISSEMENT : Les données supprimées sont irrécupérables",
    permanentWarningText:
      "Veuillez noter que la suppression du compte et des données est définitive et irréversible. Une fois le traitement terminé, toutes les factures, clients et données de stock sont effacés définitivement et ne peuvent en aucun cas être récupérés.",
    stepsTitle: "Instructions de suppression et vérification d'identité",
    stepsDesc:
      "Pour protéger la confidentialité de vos données, la demande doit être envoyée depuis l'e-mail enregistré :",
    steps: [
      {
        num: "01",
        title: "Accédez à votre e-mail enregistré",
        text: "Ouvrez la boîte de messagerie de l'adresse utilisée lors de votre inscription à Lahza.",
      },
      {
        num: "02",
        title: "Écrivez à m7amedenho@hotmail.com",
        text: "Créez un message adressé au développeur : m7amedenho@hotmail.com.",
      },
      {
        num: "03",
        title: "Précisez l'objet et les identifiants",
        text: "Objet : « Demande de suppression de compte Lahza ». Mentionnez votre e-mail et le nom de votre boutique.",
      },
      {
        num: "04",
        title: "Suppression sous 2 jours ouvrables",
        text: "Nos équipes traitent la suppression complète sous 48 heures et vous envoient une confirmation.",
      },
    ],
    dataDeletedTitle: "Catégories de données supprimées définitivement",
    dataDeletedDesc:
      "Les catégories de données suivantes sont intégralement effacées de nos serveurs :",
    dataDeletedList: [
      {
        title: "Identifiants et authentification",
        desc: "E-mail, mot de passe chiffré et jetons de connexion.",
      },
      {
        title: "Profil et informations personnelles",
        desc: "Nom, numéro de téléphone et nom de l'entreprise.",
      },
      {
        title: "Factures et données financières",
        desc: "Toutes les factures, devis, reçus et opérations de caisse.",
      },
      {
        title: "Catalogue et stocks",
        desc: "Articles, prix, codes-barres et niveaux de stocks.",
      },
      {
        title: "Contacts clients et fournisseurs",
        desc: "Répertoire clients, coordonnées et soldes.",
      },
      {
        title: "Identifiants d'appareils et notifications",
        desc: "Tokens de notification push et identifiants publicitaires.",
      },
    ],
    retentionTitle: "Politique de conservation des données",
    retentionText:
      "Red Technology applique une politique de non-conservation : aucune copie de sauvegarde n'est conservée à l'issue du délai de traitement de 2 jours.",
    blogPromoTitle: "Documentation officielle",
    blogPromoText:
      "Consultez notre article officiel détaillé sur la suppression de compte dans le journal Red Technology.",
    blogPromoBtn: "Lire l'article de blog",
    quickInfoApp: "Lahza - Factures et Ventes",
    quickInfoDeveloper: "Red Technology (Mohamed Hamed)",
    quickInfoProcessing: "2 jours ouvrables (48 h)",
    quickInfoMethod: "E-mail enregistré",
  },
  de: {
    badge: "Google Play Datensicherheit & Kontolöschung",
    appTitle: "Lahza - Rechnungs- und Verkaufs-App",
    developer: "Red Technology · Mohamed Hamed (@m7amedenho)",
    mainHeading: "Antrag auf Löschung des Kontos und der Daten für Lahza",
    subHeading:
      "Offizielle Richtlinie und Anleitung zur dauerhaften Löschung Ihres Kontos und aller zugehörigen Daten gemäß den Google Play Datensicherheitsrichtlinien.",
    emailLabel: "Offizielle Kontakt-E-Mail für Anträge:",
    emailAddress: "m7amedenho@hotmail.com",
    timeframeLabel: "Bearbeitungszeit:",
    timeframeValue: "2 Werktage (maximal 48 Stunden)",
    copyBtn: "E-Mail-Adresse kopieren",
    copiedBtn: "E-Mail erfolgreich kopiert!",
    mailBtn: "Löschantrag jetzt per E-Mail senden",
    permanentWarningTitle: "WICHTIGER HINWEIS: Gelöschte Daten können nicht wiederhergestellt werden",
    permanentWarningText:
      "Bitte beachten Sie, dass die Kontolöschung endgültig und unwiderruflich ist. Nach der Löschung werden alle Rechnungen, Artikel und Kundendaten dauerhaft vernichtet.",
    stepsTitle: "Schritte zur Kontolöschung und Identitätsprüfung",
    stepsDesc:
      "Um Missbrauch zu verhindern, muss der Antrag von Ihrer registrierten E-Mail-Adresse gesendet werden:",
    steps: [
      {
        num: "01",
        title: "Registrierte E-Mail öffnen",
        text: "Öffnen Sie das E-Mail-Konto, mit dem Sie sich bei Lahza registriert haben.",
      },
      {
        num: "02",
        title: "E-Mail an m7amedenho@hotmail.com senden",
        text: "Senden Sie eine Nachricht an die offizielle Adresse: m7amedenho@hotmail.com.",
      },
      {
        num: "03",
        title: "Betreff und Kontoinformationen angeben",
        text: "Betreff: «Lahza Account Deletion Request». Geben Sie Ihre E-Mail und den Namen Ihres Geschäfts an.",
      },
      {
        num: "04",
        title: "Bearbeitung innerhalb von 2 Tagen",
        text: "Wir löschen alle Daten innerhalb von 48 Stunden und senden Ihnen eine Bestätigung.",
      },
    ],
    dataDeletedTitle: "Dauerhaft gelöschte Datenarten",
    dataDeletedDesc:
      "Folgende Datenkategorien werden vollständig und unwiderruflich von unseren Servern entfernt:",
    dataDeletedList: [
      {
        title: "Authentifizierung & Zugangsdaten",
        desc: "E-Mail-Adresse, verschlüsseltes Passwort und Anmeldetokens.",
      },
      {
        title: "Profil- und Kontaktdaten",
        desc: "Name, Telefonnummer und Geschäftsbezeichnung.",
      },
      {
        title: "Rechnungen & Finanzunterlagen",
        desc: "Sämtliche Verkaufsrechnungen, Angebote und Kassenbewegungen.",
      },
      {
        title: "Warenkatalog & Lagerbestand",
        desc: "Artikel, Preise, Barcodes und Bestandszahlen.",
      },
      {
        title: "Kunden- & Lieferantenkontakte",
        desc: "Gespeicherte Kundendaten und Transaktionshistorien.",
      },
      {
        title: "Geräte-IDs & Benachrichtigungstokens",
        desc: "Push-Tokens und werbebezogene Identifikatoren.",
      },
    ],
    retentionTitle: "Datenaufbewahrungsrichtlinie",
    retentionText:
      "Red Technology speichert nach der 2-tägigen Frist keinerlei Sicherungskopien Ihrer Daten. Alle Datensätze werden restlos vernichtet.",
    blogPromoTitle: "Offizieller Blog-Leitfaden",
    blogPromoText:
      "Lesen Sie unseren ausführlichen Leitfaden im Red Technology Magazin.",
    blogPromoBtn: "Blogbeitrag lesen",
    quickInfoApp: "Lahza - Invoices & Sales",
    quickInfoDeveloper: "Red Technology (Mohamed Hamed)",
    quickInfoProcessing: "2 Werktage (48 Stunden)",
    quickInfoMethod: "Registrierte E-Mail-Adresse",
  },
  it: {
    badge: "Sicurezza dei dati e cancellazione account — Google Play",
    appTitle: "App Lahza - Fatture e Vendite",
    developer: "Red Technology · Mohamed Hamed (@m7amedenho)",
    mainHeading: "Richiesta di cancellazione account e dati per l'app Lahza",
    subHeading:
      "Guida ufficiale e procedura per richiedere la cancellazione definitiva del proprio account e di tutti i dati associati, in conformità con gli standard Google Play.",
    emailLabel: "E-mail ufficiale per le richieste:",
    emailAddress: "m7amedenho@hotmail.com",
    timeframeLabel: "Tempi di elaborazione:",
    timeframeValue: "2 giorni lavorativi (entro 48 ore al massimo)",
    copyBtn: "Copia indirizzo e-mail",
    copiedBtn: "E-mail copiata con successo!",
    mailBtn: "Invia richiesta via e-mail ora",
    permanentWarningTitle: "AVVISO IMPORTANTE: I dati cancellati non possono essere recuperati",
    permanentWarningText:
      "La cancellazione dell'account e dei dati è definitiva e irreversibile. Tutte le fatture, i dati di inventario e i clienti vengono cancellati per sempre.",
    stepsTitle: "Istruzioni per la richiesta e verifica dell'identità",
    stepsDesc:
      "Per garantire la sicurezza, la richiesta deve provenire dall'indirizzo e-mail registrato:",
    steps: [
      {
        num: "01",
        title: "Accedi all'e-mail registrata",
        text: "Apri la casella di posta associata all'account Lahza.",
      },
      {
        num: "02",
        title: "Invia un'e-mail a m7amedenho@hotmail.com",
        text: "Scrivi all'indirizzo dello sviluppatore: m7amedenho@hotmail.com.",
      },
      {
        num: "03",
        title: "Specifica oggetto e dettagli del negozio",
        text: "Oggetto: «Richiesta cancellazione account Lahza». Includi il nome del negozio e l'e-mail registrata.",
      },
      {
        num: "04",
        title: "Elaborazione entro 2 giorni",
        text: "I dati verranno rimossi completamente entro 48 ore lavorative con successiva conferma.",
      },
    ],
    dataDeletedTitle: "Dati eliminati definitivamente",
    dataDeletedDesc:
      "Le seguenti categorie di dati vengono eliminate permanentemente dai nostri server:",
    dataDeletedList: [
      {
        title: "Dati di accesso e autenticazione",
        desc: "E-mail, password criptata e token di sessione.",
      },
      {
        title: "Profilo e dati di contatto",
        desc: "Nome, telefono e denominazione aziendale.",
      },
      {
        title: "Fatture di vendita e contabilità",
        desc: "Fatture, ricevute, preventivi e movimenti di cassa.",
      },
      {
        title: "Catalogo articoli e scorte",
        desc: "Prodotti, prezzi, codici a barre e quantità di magazzino.",
      },
      {
        title: "Contatti clienti e fornitori",
        desc: "Dati anagrafici dei clienti e saldo conti.",
      },
      {
        title: "Identificatori dispositivo",
        desc: "Token di notifica push e identificatori di analisi.",
      },
    ],
    retentionTitle: "Politica di conservazione dei dati",
    retentionText:
      "Red Technology applica una politica di conservazione zero: nessun dato viene archiviato al termine del periodo di 2 giorni.",
    blogPromoTitle: "Documentazione ufficiale",
    blogPromoText:
      "Leggi l'articolo completo nel magazine di Red Technology.",
    blogPromoBtn: "Leggi l'articolo sul blog",
    quickInfoApp: "Lahza - Fatture e Vendite",
    quickInfoDeveloper: "Red Technology (Mohamed Hamed)",
    quickInfoProcessing: "2 giorni lavorativi (48 ore)",
    quickInfoMethod: "E-mail registrata",
  },
};

export function DeleteAccountLahzaClient() {
  const [lang, setLang] = useState<Lang>("ar");
  const [copied, setCopied] = useState(false);

  const t = contentMap[lang];
  const isRtl = lang === "ar";

  function handleCopy() {
    navigator.clipboard.writeText("m7amedenho@hotmail.com").then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  }

  const mailSubject = encodeURIComponent(
    lang === "ar"
      ? "طلب حذف حساب تطبيق لحظة - Lahza Account Deletion"
      : "Lahza Account Deletion Request"
  );
  const mailBody = encodeURIComponent(
    lang === "ar"
      ? "مرحباً فريق دعم تطبيق لحظة،\n\nأطلب بموجب هذه الرسالة حذف حسابي وكافة بياناتي بشكل نهائي من تطبيق لحظة.\n\nالبريد الإلكتروني المسجل: \nاسم المتجر / النشاط: \nرقم الهاتف (اختياري): \n\nأقر بعلمي بأن عملية الحذف نهائية ولا يمكن استرجاع البيانات بعد تنفيذها.\nشكراً لكم."
      : "Hello Lahza Support Team,\n\nI hereby request the permanent deletion of my account and all associated data from the Lahza mobile application.\n\nRegistered Email: \nStore / Business Name: \nPhone Number (Optional): \n\nI understand that this deletion is permanent and irreversible.\nThank you."
  );
  const mailtoHref = `mailto:m7amedenho@hotmail.com?subject=${mailSubject}&body=${mailBody}`;

  return (
    <article
      className="policy-page delete-account-page"
      lang={lang}
      dir={isRtl ? "rtl" : "ltr"}
    >
      <header className="delete-header">
        <div className="delete-top-nav">
          <Link href="/" className="back-link">
            {lang === "ar" ? "← العودة للرئيسية" : "← Back to Home"}
          </Link>

          {/* Interactive Multi-Language Switcher */}
          <div
            className="lang-switcher"
            role="group"
            aria-label="Language Selector"
          >
            {(["ar", "en", "fr", "de", "it"] as Lang[]).map((l) => (
              <button
                key={l}
                type="button"
                className={`lang-btn ${lang === l ? "active" : ""}`}
                onClick={() => setLang(l)}
              >
                {l === "ar"
                  ? "العربية"
                  : l === "en"
                  ? "English"
                  : l === "fr"
                  ? "Français"
                  : l === "de"
                  ? "Deutsch"
                  : "Italiano"}
              </button>
            ))}
          </div>
        </div>

        <div className="badge-compliance">{t.badge}</div>
        <h1>{t.mainHeading}</h1>
        <p className="delete-sub">{t.subHeading}</p>

        {/* Quick Meta Grid */}
        <div className="delete-quick-grid">
          <div className="quick-item">
            <span className="quick-label">
              {lang === "ar" ? "التطبيق" : "Application"}
            </span>
            <strong>{t.quickInfoApp}</strong>
          </div>
          <div className="quick-item">
            <span className="quick-label">
              {lang === "ar" ? "المطور" : "Developer"}
            </span>
            <strong>{t.quickInfoDeveloper}</strong>
          </div>
          <div className="quick-item">
            <span className="quick-label">
              {lang === "ar" ? "مدة المعالجة" : "Turnaround Time"}
            </span>
            <strong className="highlight-time">{t.quickInfoProcessing}</strong>
          </div>
          <div className="quick-item">
            <span className="quick-label">
              {lang === "ar" ? "طريقة التحقق" : "Verification"}
            </span>
            <strong>{t.quickInfoMethod}</strong>
          </div>
        </div>
      </header>

      {/* Critical Warning Box */}
      <section className="delete-warning-banner" role="alert">
        <div className="warning-icon">⚠️</div>
        <div className="warning-content">
          <h3>{t.permanentWarningTitle}</h3>
          <p>{t.permanentWarningText}</p>
        </div>
      </section>

      {/* Action Box with Email & Buttons */}
      <section className="delete-action-card">
        <div className="action-card-header">
          <div className="action-email-block">
            <span className="email-label">{t.emailLabel}</span>
            <span className="email-address" dir="ltr">
              {t.emailAddress}
            </span>
          </div>
          <div className="action-timeframe-block">
            <span className="timeframe-label">{t.timeframeLabel}</span>
            <span className="timeframe-badge">{t.timeframeValue}</span>
          </div>
        </div>

        <div className="action-buttons-group">
          <a
            href={mailtoHref}
            className="btn-primary-action"
            aria-label={t.mailBtn}
          >
            <span className="icon">✉️</span>
            <span>{t.mailBtn}</span>
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className={`btn-secondary-action ${copied ? "copied" : ""}`}
            aria-label={t.copyBtn}
          >
            <span className="icon">{copied ? "✓" : "📋"}</span>
            <span>{copied ? t.copiedBtn : t.copyBtn}</span>
          </button>
        </div>
      </section>

      {/* Steps */}
      <section className="delete-steps-section">
        <h2>{t.stepsTitle}</h2>
        <p>{t.stepsDesc}</p>
        <div className="steps-container">
          {t.steps.map((s) => (
            <div key={s.num} className="step-card">
              <span className="step-num">{s.num}</span>
              <div className="step-body">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Data Deleted Categories */}
      <section className="delete-data-section">
        <h2>{t.dataDeletedTitle}</h2>
        <p>{t.dataDeletedDesc}</p>
        <div className="data-cards-grid">
          {t.dataDeletedList.map((item, idx) => (
            <div key={idx} className="data-card">
              <div className="data-card-indicator">✕</div>
              <div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Retention Policy */}
      <section className="delete-retention-section">
        <h2>{t.retentionTitle}</h2>
        <p>{t.retentionText}</p>
      </section>

      {/* Link to Blog Documentation */}
      <section className="delete-blog-promo">
        <div className="promo-text">
          <h3>{t.blogPromoTitle}</h3>
          <p>{t.blogPromoText}</p>
        </div>
        <Link href="/blog/delete-lahza-account" className="btn-blog-link">
          {t.blogPromoBtn} →
        </Link>
      </section>

      {/* Policy Footer Links */}
      <nav className="policy-links" aria-label="Policy Navigation">
        {policyLinks.map((link) => (
          <Link key={link.href} href={link.href}>
            {link.labels[lang === "ar" ? 0 : lang === "en" ? 1 : lang === "fr" ? 2 : lang === "de" ? 4 : 3]}
          </Link>
        ))}
      </nav>
    </article>
  );
}
