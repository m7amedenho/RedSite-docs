import { frappeProducts } from "../_data/frappe-products";
import type { Language } from "../_data/home-data";
export function FrappeProductsSection({
  language = "ar",
}: {
  language?: Language;
}) {
  const index = ["ar", "en", "fr", "it", "de"].indexOf(language);
  const heading = [
    "RedERP هو البداية. وسّع منظومة أعمالك.",
    "RedERP is the beginning. Extend your business platform.",
    "RedERP est un début. Étendez votre plateforme.",
    "RedERP è l’inizio. Amplia la tua piattaforma.",
    "RedERP ist der Anfang. Erweitern Sie Ihre Plattform.",
  ][index];
  const text = [
    "تطبيقات Frappe المتخصصة تفتح مسارات إضافية للمبيعات والموظفين والتعلم والدعم والتحليلات. ندرس التطبيق المناسب وإمكانية ربطه مع RedERP حسب احتياجات شركتك.",
    "Explore specialized Frappe apps for sales, people, learning, support and analytics. We assess the right application and integration scope for your company.",
    "Découvrez les applications Frappe pour les ventes, le personnel, la formation, le support et l’analyse. Nous évaluons le périmètre adapté à votre entreprise.",
    "Scopri le applicazioni Frappe per vendite, personale, formazione, assistenza e analisi. Valutiamo il perimetro adatto alla tua azienda.",
    "Entdecken Sie Frappe-Apps für Vertrieb, Personal, Lernen, Support und Analysen. Wir prüfen den passenden Integrationsumfang für Ihr Unternehmen.",
  ][index];
  const more = [
    "استكشف المنتج",
    "Explore product",
    "Découvrir le produit",
    "Scopri il prodotto",
    "Produkt ansehen",
  ][index];
  const scope = [
    "هذه منتجات Frappe مستقلة؛ لا تشمل الباقات القياسية جميع التطبيقات تلقائيًا. يتحدد التنفيذ والربط والاستضافة في عرض مستقل.",
    "These are separate Frappe products, not automatically included in every plan. Deployment, integration and hosting are scoped separately.",
    "Ces produits Frappe sont distincts et ne sont pas tous inclus dans les forfaits. Déploiement, intégration et hébergement font l’objet d’un périmètre séparé.",
    "Sono prodotti Frappe separati, non inclusi automaticamente nei piani. Implementazione, integrazione e hosting vengono definiti separatamente.",
    "Dies sind separate Frappe-Produkte, nicht automatisch Bestandteil jedes Tarifs. Bereitstellung, Integration und Hosting werden gesondert vereinbart.",
  ][index];
  return (
    <section className="frappe-products page-width" id="products">
      <h2>{heading}</h2>
      <p>{text}</p>
      <div className="frappe-product-list">
        {frappeProducts.map((product) => (
          <a
            key={product.path}
            href={`https://frappe.io/${product.path}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <strong>{product.name}</strong>
            <p>{product.descriptions[index]}</p>
            <small>{more}</small>
          </a>
        ))}
      </div>
      <p className="product-scope">{scope}</p>
    </section>
  );
}
