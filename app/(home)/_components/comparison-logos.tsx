import Image from "next/image";
import { Localized } from "./localized";

const systems = [
  { name: "Odoo", slug: "odoo", logo: "odoo.svg" },
  { name: "SAP Business One", slug: "sap-business-one", logo: "sap.svg" },
  { name: "NetSuite", slug: "netsuite", logo: "netsuite.svg" },
  { name: "Zoho One", slug: "zoho-one", logo: "zoho.svg" },
  { name: "QuickBooks", slug: "quickbooks", logo: "quickbooks.svg" },
];

export function ComparisonLogos() {
  return <Localized><div className="system-compare">
    {systems.map((system) => <a href={`/blog/rederp-vs-${system.slug}`} key={system.slug}>
      <span>RedERP</span><b>VS.</b>
      <Image className={`comparison-logo comparison-logo-${system.slug}`} src={`/comparisons/${system.logo}`} alt={system.name} width={180} height={60} />
      <i>عرض المقارنة</i>
    </a>)}
  </div></Localized>;
}
