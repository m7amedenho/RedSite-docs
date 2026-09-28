import type { Metadata } from "next";
import Link from "next/link";
import { policies, policyLinks } from "@/lib/policies";
import { absoluteUrl } from "@/lib/site";
export function policyMetadata(slug: string): Metadata {
  const policy = policies[slug];
  return { title: `${policy.title} | Red Technology`, description: policy.description, alternates: { canonical: absoluteUrl(`/${slug}`) }, openGraph: { title: `${policy.title} | Red Technology`, description: policy.description, url: absoluteUrl(`/${slug}`), locale: "ar_EG", type: "website" } };
}
export function PolicyPage({ slug }: { slug: string }) {
  const policy = policies[slug];
  return <article className="policy-page" lang="ar" dir="rtl">
    <header><Link href="/">الرئيسية</Link><h1>{policy.title}</h1><p>{policy.description}</p></header>
    {policy.sections.map((section) => <section key={section.title}><h2>{section.title}</h2>{section.text ? <p>{section.text}</p> : null}{section.items ? section.ordered ? <ol>{section.items.map((item) => <li key={item}>{item}</li>)}</ol> : <ul>{section.items.map((item) => <li key={item}>{item}</li>)}</ul> : null}{section.note ? <p className="policy-note">{section.note}</p> : null}</section>)}
    {slug === "support" ? <div className="policy-contact"><a href="mailto:support@redtch.com">أرسل تذكرة بالبريد الإلكتروني</a><a href="https://wa.me/201118480046" target="_blank" rel="noopener noreferrer">تواصل عبر واتساب</a></div> : null}
    <nav className="policy-links" aria-label="السياسات والدعم">{policyLinks.filter((link) => link.href !== `/${slug}`).map((link) => <Link key={link.href} href={link.href}>{link.labels[0]}</Link>)}</nav>
  </article>;
}
