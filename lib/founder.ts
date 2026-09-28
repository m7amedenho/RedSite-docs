import { absoluteUrl } from "./site";
export const founder = {
  "@type": "Person",
  "@id": absoluteUrl("/team/m7amedenho#person"),
  name: "محمد حامد",
  alternateName: ["m7amedenho", "Mohamed Hamed"],
  url: absoluteUrl("/team/m7amedenho"),
  jobTitle: "Founder, Software Developer & LLM Engineer",
  description: "محمد حامد (m7amedenho)، مؤسس Red Technology ومطور برمجيات ومهندس أنظمة LLM. يعمل على حلول ERP وSaaS باستخدام .NET وNext.js وLaravel وتطبيقات الذكاء الاصطناعي.",
  sameAs: [
    "https://github.com/m7amedenho",
    "https://7amedenho.vercel.app/",
    "https://www.linkedin.com/in/m7amedenho/",
    "https://www.instagram.com/m.7amedenho/",
    "https://www.tiktok.com/@dev.hamedenho",
    "https://www.facebook.com/mo7amed7amedenho",
  ],
  email: "m7amedenho@hotmail.com",
  knowsAbout: [".NET", "ABP Framework", "Next.js", "React", "Laravel", "Flutter", "SaaS", "Clean Architecture", "ERPNext", "LLM Engineering", "RAG", "AI Agents", "Vector Databases"],
  worksFor: { "@type": "Organization", name: "Red Technology", url: absoluteUrl("/") },
};
