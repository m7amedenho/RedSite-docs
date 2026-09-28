"use client";
import { useRef } from "react";
import { Localized } from "./localized";

export function ModuleTabList({ modules, active, onChange }: { modules: { id: string; title: string; titleEn: string }[]; active: number; onChange: (index: number) => void }) {
  const list = useRef<HTMLDivElement>(null);
  return <Localized>
    <div ref={list} className="tab-list" role="tablist" aria-label="وحدات النظام" aria-orientation="vertical">
      {modules.map((module, index) => <button key={module.id} id={`tab-${module.id}`} type="button" role="tab" tabIndex={active === index ? 0 : -1} aria-selected={active === index} aria-controls={`panel-${module.id}`} onClick={() => onChange(index)} onKeyDown={(event) => {
        const direction = event.key === "ArrowDown" ? 1 : event.key === "ArrowUp" ? -1 : 0;
        if (!direction && !["Home", "End"].includes(event.key)) return;
        event.preventDefault();
        const next = event.key === "Home" ? 0 : event.key === "End" ? modules.length - 1 : (index + direction + modules.length) % modules.length;
        onChange(next);
        const button = list.current?.querySelectorAll<HTMLButtonElement>("button")[next];
        button?.focus();
        button?.scrollIntoView({ block: "nearest", inline: "nearest" });
      }}><span>{String(index + 1).padStart(2, "0")}</span>{module.title}</button>)}
    </div>
  </Localized>;
}
