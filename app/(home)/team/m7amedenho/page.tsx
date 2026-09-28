import type { Metadata } from "next";
import Link from "next/link";
import { founder } from "@/lib/founder";
import { jsonLd } from "@/lib/site";
import "./profile.css";

export const metadata: Metadata = {
  title: "محمد حامد · m7amedenho | مؤسس RED ومطور برمجيات ومهندس LLM",
  description: founder.description,
  alternates: { canonical: "/team/m7amedenho" },
  authors: [{ name: founder.name, url: founder.url }],
  openGraph: { title: "محمد حامد | Mohamed Hamed · m7amedenho", description: founder.description, url: founder.url, type: "profile", firstName: "Mohamed", lastName: "Hamed", username: "m7amedenho" },
  twitter: { card: "summary", title: "محمد حامد · m7amedenho", description: founder.description },
};
const projects = [
  ["Redline", "تطبيق Flutter لمندوبي المبيعات يعمل بأسلوب Offline-first ويتكامل مع ERPNext لربط العمل الميداني بالنظام.", "Flutter · Dart · ERPNext", "Redline-Representative-App-ERPNEXT"],
  ["RedGerm", "منصة لإدارة برامج تربية النباتات والتجارب الحقلية، من إدارة المواد الوراثية إلى إطلاق الأصناف.", "Laravel · React · Inertia.js · Python · R · PostgreSQL", "RedGerm-Plant-Breeding-System"],
  ["Mizan — ميزان", "تطبيق عربي يجمع الإنتاجية والمهام والعادات وإدارة الميزانية والمشاريع في تجربة واحدة.", "React Native · Expo · Supabase", "mizan"],
  ["MCP Frappe", "تكامل MCP لتمكين نماذج اللغة من قراءة بيانات Frappe وتنفيذ إجراءات الأعمال مع صلاحيات وضوابط واضحة.", "Python · Frappe · MCP", "mcp-frappe"],
  ["Red Attendance", "تطبيق لتتبع الوقت والحضور مع تخزين محلي دون اتصال وتصدير التقارير إلى Excel.", "Flutter · SQLite", "Red-Attendance"],
  ["Centre Management System", "نظام لإدارة المراكز؛ تطوير واجهة Next.js وتكييف التكامل مع الخلفية، بالتعاون مع ahegazy0 الذي طور الخلفية.", "Next.js · TypeScript · FastAPI", "centre-management-system"],
];
const otherProjects = [
  ["Gold Royal", "متابعة أسعار الذهب في السوق المصري ومقارنة الأسعار المحلية بالعالمية.", "Laravel · React · Inertia.js"],
  ["Farhetna", "خدمة SaaS مصغرة للدعوات الرقمية للأفراح في السوق المصري.", "Next.js · Prisma · Paymob · Cloudflare R2"],
  ["LLM Business Assistant", "مساعد ذكاء اصطناعي للشركات يستخدم RAG للوصول إلى بياناتها الداخلية.", "Python · LangChain · FastAPI · Pinecone"],
  ["ERP System", "تطوير منصة لتخطيط موارد المؤسسات مع خلفية مبنية على ABP Framework.", ".NET · ABP Framework · Next.js · PostgreSQL"],
  ["AI Sales Evaluation Engine", "محرك لتقييم أداء مندوبي المبيعات باستخدام نماذج اللغة.", "FastAPI · LangChain · PostgreSQL"],
];
export default function FounderPage() {
  return <main className="founder-page" dir="rtl" lang="ar">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd({ "@context": "https://schema.org", "@type": "ProfilePage", url: founder.url, mainEntity: founder }) }} />
    <nav className="founder-nav founder-wrap" aria-label="روابط الصفحة"><Link href="/eg">Red Technology</Link><Link href="/blog">مجلة RedERP</Link></nav>
    <header className="founder-hero"><div className="founder-wrap">
      <h1>محمد حامد</h1><p className="founder-handle" dir="ltr">Mohamed Hamed · @m7amedenho</p>
      <p>مؤسس Red Technology، مطور برمجيات ومهندس أنظمة نماذج اللغة الكبيرة. أبني حلول ERP وSaaS وتطبيقات ذكاء اصطناعي تربط التقنية باحتياجات الأعمال.</p>
      <div className="founder-links"><a href="https://github.com/m7amedenho">GitHub</a><a href="https://7amedenho.vercel.app/">الموقع الشخصي</a><a href="https://www.linkedin.com/in/m7amedenho/">LinkedIn</a><a href="mailto:m7amedenho@hotmail.com">تواصل بالبريد</a></div>
    </div></header>
    <div className="founder-wrap">
      <section className="founder-section"><h2>عن محمد حامد</h2>
        <p>أعمل في تطوير البرمجيات منذ 2019، بخبرة تمتد لأكثر من سبع سنوات عبر أنظمة أعمال وتطبيقات ويب وموبايل. بدأت جذوري التقنية مع .NET، ثم React منذ 2021 وNext.js منذ 2022، إلى جانب Laravel وFlutter.</p>
        <p>أدرس الرياضيات بجامعة الأزهر، وأهتم بتصميم الأنظمة وفق مبادئ Clean Architecture. تنوع التقنيات في عملي يأتي من احتياجات المشاريع الفعلية؛ التركيز الحالي هو هندسة أنظمة LLM، وبناء منتجات أعمال تستفيد من الذكاء الاصطناعي.</p>
        <p>بصفتي مؤسس RED وعضو فريق تطوير RedERP، أعمل على حلول تربط الحسابات والمخزون والمبيعات والتصنيع، وتوسّع تجربة التشغيل إلى المكتب والهاتف.</p>
      </section>
      <section className="founder-section"><h2>مجالات العمل</h2><div className="founder-grid">
        <article><h3>الذكاء الاصطناعي وهندسة LLM</h3><p>أنظمة RAG، وكلاء الذكاء الاصطناعي، قواعد البيانات المتجهية، ومساعدات الأعمال المتصلة ببيانات الشركات.</p><p className="founder-stack" dir="ltr">Python · LangChain · LlamaIndex · FastAPI · Pinecone · ChromaDB · Ollama · OpenAI · Claude · Gemini · Hugging Face</p></article>
        <article><h3>تطوير الويب وأنظمة الأعمال</h3><p>واجهات وتطبيقات متكاملة وخدمات API وحلول ERP وSaaS، مع اهتمام ببنية الكود وقابلية الصيانة.</p><p className="founder-stack" dir="ltr">C# · .NET · ABP Framework · Next.js · React · TypeScript · Laravel · Node.js</p></article>
        <article><h3>الموبايل والبنية التحتية</h3><p>تطبيقات متعددة المنصات وتجارب Offline-first، وقواعد بيانات وأدوات تشغيل ونشر.</p><p className="founder-stack" dir="ltr">Flutter · React Native · PostgreSQL · MySQL · Prisma · TiDB · Docker · Git</p></article>
        <article><h3>الرياضيات والتصميم</h3><p>الجبر الخطي والتفاضل والإحصاء والرياضيات المتقطعة والطرق العددية، إلى جانب أدوات تصميم الواجهات والمحتوى المرئي.</p><p className="founder-stack" dir="ltr">Figma · Adobe · Blender · Tailwind CSS · shadcn/ui · Ant Design</p></article>
      </div></section>
      <section className="founder-section"><h2>مشاريع عامة مختارة</h2><div className="founder-grid">{projects.map(([name, description, stack, repo]) => <article key={name}><h3><a href={`https://github.com/m7amedenho/${repo}`}>{name}</a></h3><p>{description}</p><p className="founder-stack" dir="ltr">{stack}</p></article>)}</div></section>
      <section className="founder-section"><h2>أعمال أخرى</h2><div className="founder-grid">{otherProjects.map(([name, description, stack]) => <article key={name}><h3>{name}</h3><p>{description}</p><p className="founder-stack" dir="ltr">{stack}</p></article>)}</div></section>
      <section className="founder-section"><h2>المقالات والمعرفة العملية</h2><p>أشارك عبر مجلة RedERP محتوى عن الحسابات والمبيعات والمشتريات والمخزون والتصنيع، ومقارنات أنظمة إدارة الأعمال.</p><Link href="/blog">اقرأ مقالات محمد حامد</Link></section>
      <section className="founder-section"><h2>تواصل معي</h2><p>تجدني باسم m7amedenho على GitHub وLinkedIn، أو عبر البريد <a href="mailto:m7amedenho@hotmail.com" dir="ltr">m7amedenho@hotmail.com</a>.</p><div className="founder-links"><a href="https://www.instagram.com/m.7amedenho/">Instagram</a><a href="https://www.tiktok.com/@dev.hamedenho">TikTok</a><a href="https://www.facebook.com/mo7amed7amedenho">Facebook</a></div></section>
      <footer><Link href="/eg">العودة إلى RedERP</Link></footer>
    </div>
  </main>;
}
