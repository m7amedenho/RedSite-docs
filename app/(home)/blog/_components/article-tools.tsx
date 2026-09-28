"use client";
import { useEffect, useRef, useState } from "react";
import { blogText, type BlogLanguage } from "@/lib/blog/i18n";
export function ArticleTools({ language = "ar" }: { language?: BlogLanguage }) {
  const t = blogText(language);
  const bar = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    function update() {
      const distance =
        document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current)
        bar.current.style.transform = `scaleX(${distance > 0 ? Math.min(1, window.scrollY / distance) : 1})`;
    }
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return (
    <>
      <div className="article-progress" ref={bar} aria-hidden="true" />
      <div className="article-tools">
        <button
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(window.location.href);
              setCopied(true);
            } catch {
              setCopied(false);
            }
          }}
        >
          {copied ? t("تم نسخ الرابط") : t("نسخ رابط المقال")}
        </button>
        <button onClick={() => window.print()}>{t("طباعة المقال")}</button>
        <span role="status">{copied ? t("الرابط جاهز للمشاركة") : ""}</span>
      </div>
    </>
  );
}
