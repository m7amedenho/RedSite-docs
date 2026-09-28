"use client";
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import "../search-dropdown.css";
type Result = { title: string; description: string; url: string; type: string };
export function GlobalSearch({
  marketCode,
  language = "ar",
}: {
  marketCode?: string;
  language?: "ar" | "en" | "fr" | "it" | "de";
}) {
  const localeIndex = ["ar", "en", "fr", "it", "de"].indexOf(language);
  const label = {
    button: ["البحث", "Search", "Rechercher", "Cerca", "Suche"],
    title: [
      "ابحث في RedERP",
      "Search RedERP",
      "Rechercher dans RedERP",
      "Cerca in RedERP",
      "RedERP durchsuchen",
    ],
    close: ["إغلاق", "Close", "Fermer", "Chiudi", "Schließen"],
    description: [
      "المقالات والمقارنات والضرائب ودليل المستخدم",
      "Articles, comparisons, taxes and documentation",
      "Articles, comparaisons, fiscalité et documentation",
      "Articoli, confronti, imposte e documentazione",
      "Artikel, Vergleiche, Steuern und Dokumentation",
    ],
    hint: [
      "اكتب حرفين على الأقل للبحث.",
      "Enter at least two characters.",
      "Saisissez au moins deux caractères.",
      "Inserisci almeno due caratteri.",
      "Mindestens zwei Zeichen eingeben.",
    ],
    loading: [
      "جارٍ البحث…",
      "Searching…",
      "Recherche…",
      "Ricerca…",
      "Suche läuft…",
    ],
    empty: [
      "لا توجد نتائج. جرّب اسم الوحدة أو البلد أو البرنامج.",
      "No results. Try a module, country or product.",
      "Aucun résultat. Essayez un module, pays ou produit.",
      "Nessun risultato. Prova un modulo, paese o prodotto.",
      "Keine Ergebnisse. Versuchen Sie ein Modul, Land oder Produkt.",
    ],
    error: [
      "تعذر البحث. عدّل الكلمات للمحاولة مجددا.",
      "Search failed. Change the query to retry.",
      "Recherche impossible. Modifiez la requête.",
      "Ricerca non riuscita. Modifica la query.",
      "Suche fehlgeschlagen. Ändern Sie die Suchwörter.",
    ],
    placeholder: [
      "ابحث عن موضوع أو نظام أو دولة…",
      "Search a topic, system or country…",
      "Recherchez un sujet, système ou pays…",
      "Cerca un argomento, sistema o paese…",
      "Thema, System oder Land suchen…",
    ],
    popular: [
      "موضوعات شائعة",
      "Popular topics",
      "Sujets populaires",
      "Argomenti popolari",
      "Beliebte Themen",
    ],
    results: ["نتيجة", "results", "résultats", "risultati", "Ergebnisse"],
  };
  const l = (key: keyof typeof label) => label[key][localeIndex];
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const mobileInput = useRef<HTMLInputElement>(null);
  function focusInput() {
    (window.matchMedia("(max-width: 720px)").matches ? mobileInput.current : input.current)?.focus();
  }
  const restoringFocus = useRef(false);
  const [opened, setOpened] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Result[]>([]);
  const [status, setStatus] = useState(l("hint"));
  function close(restore = false) {
    setOpened(false);
    if (restore) {
      restoringFocus.current = true;
      focusInput();
      restoringFocus.current = false;
    }
  }
  useLayoutEffect(() => {
    if (!opened) return;
    function position() {
      const panel =
        root.current?.querySelector<HTMLElement>(".nav-search-panel");
      if (!panel || !root.current) return;
      const anchor = root.current.getBoundingClientRect().left;
      const left = Math.max(
        16,
        Math.min(anchor, window.innerWidth - panel.offsetWidth - 16),
      );
      panel.style.left = `${left - anchor}px`;
    }
    position();
    focusInput();
    window.addEventListener("resize", position);
    return () => window.removeEventListener("resize", position);
  }, [opened]);
  useEffect(() => {
    function keyboard(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpened(true);
        focusInput();
      }
      if (
        e.key === "Escape" &&
        root.current?.contains(document.activeElement)
      ) {
        e.preventDefault();
        close(true);
      }
    }
    function outside(e: PointerEvent) {
      if (!root.current?.contains(e.target as Node)) close();
    }
    document.addEventListener("keydown", keyboard);
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("keydown", keyboard);
      document.removeEventListener("pointerdown", outside);
    };
  }, []);
  useEffect(() => {
    if (!opened || query.trim().length < 2) return;
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setStatus(l("loading"));
      try {
        const response = await fetch(
          `/api/global-search?q=${encodeURIComponent(query)}&lang=${language}`,
          { signal: controller.signal },
        );
        if (!response.ok) throw new Error("Search failed");
        const data: Result[] = await response.json();
        setResults(data);
        setStatus(data.length ? `${data.length} ${l("results")}` : l("empty"));
      } catch {
        if (!controller.signal.aborted) {
          setResults([]);
          setStatus(l("error"));
        }
      }
    }, 250);
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [opened, query, language]);
  function search(value: string) {
    setQuery(value);
    setResults([]);
    setStatus(value.trim().length < 2 ? l("hint") : l("loading"));
  }
  return (
    <div
      ref={root}
      className="nav-search"
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
          close();
      }}
    >
      <button className="mobile-search-toggle" type="button" aria-label={l("title")} aria-expanded={opened} aria-controls={`${id}-panel`} onClick={() => setOpened(!opened)}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg>
      </button>
      <div className="nav-search-field">
        <input
          ref={input}
          id={`${id}-query`}
          type="search"
          role="combobox"
          aria-label={l("title")}
          aria-haspopup="dialog"
          aria-expanded={opened}
          aria-controls={`${id}-panel`}
          autoComplete="off"
          value={query}
          placeholder={l("placeholder")}
          dir={language === "ar" ? "rtl" : "ltr"}
          onFocus={() => {
            if (!restoringFocus.current) setOpened(true);
          }}
          onClick={() => setOpened(true)}
          onChange={(e) => {
            setOpened(true);
            search(e.target.value);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown" && opened) {
              e.preventDefault();
              root.current
                ?.querySelector<HTMLAnchorElement>(".global-search-results a")
                ?.focus();
            }
          }}
        />
        <kbd aria-hidden="true">Ctrl K</kbd>
      </div>
      <div
        id={`${id}-panel`}
        className="nav-search-panel"
        role="dialog"
        aria-labelledby={`${id}-title`}
        hidden={!opened}
        dir={language === "ar" ? "rtl" : "ltr"}
      >
        <div className="search-dialog-head">
          <h2 id={`${id}-title`}>{l("title")}</h2>
          <button type="button" onClick={() => close(true)}>
            {l("close")}
          </button>
        </div>
        <p>{l("description")}</p>
        <input className="mobile-search-input" ref={mobileInput} type="search" aria-label={l("title")} placeholder={l("placeholder")} value={query} onChange={(event) => search(event.target.value)} />
        <p role="status">{status}</p>
        <div
          className="global-search-results"
          onKeyDown={(e) => {
            if (!["ArrowDown", "ArrowUp"].includes(e.key)) return;
            const links = Array.from(
              e.currentTarget.querySelectorAll<HTMLAnchorElement>("a"),
            );
            const index =
              links.indexOf(document.activeElement as HTMLAnchorElement) +
              (e.key === "ArrowDown" ? 1 : -1);
            e.preventDefault();
            if (index < 0) focusInput();
            else links[Math.min(index, links.length - 1)]?.focus();
          }}
        >
          {query.trim().length >= 2 ? (
            results.map((item) => (
              <Link
                lang={item.url.startsWith("/docs") ? "en" : language}
                key={item.url}
                href={
                  marketCode && item.url.startsWith("/eg#")
                    ? item.url.replace(
                        "/eg#",
                        `/${marketCode}${language === "ar" ? "" : `/${language}`}#`,
                      )
                    : item.url
                }
                onClick={() => close()}
              >
                <small>{item.type}</small>
                <strong>{item.title}</strong>
                <span>{item.description}</span>
              </Link>
            ))
          ) : (
            <div className="search-suggestions">
              <span>{l("popular")}</span>
              {(language === "ar"
                ? ["المخزون", "المحاسبة", "Odoo", "السعودية"]
                : ({ en: ["Inventory", "Accounting", "Odoo", "RedERP"], fr: ["Stock", "Comptabilité", "Odoo", "RedERP"], it: ["Magazzino", "Contabilità", "Odoo", "RedERP"], de: ["Lager", "Buchhaltung", "Odoo", "RedERP"] })[language]
              ).map((topic) => (
                <button
                  type="button"
                  key={topic}
                  onClick={() => {
                    search(topic);
                    focusInput();
                  }}
                >
                  {topic}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
