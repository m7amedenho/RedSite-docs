import Image from "next/image";
import { Localized } from "./localized";

export type ModuleMedia =
  | { type: "image"; src: string; alt: string }
  | { type: "video"; src: string; poster?: string; title: string };

export function ModuleMediaView({ media, title }: { media?: ModuleMedia; title: string }) {
  return <Localized><div className="system-media">
    {media ? (
      media.type === "video" ? (
        <video className="module-media-content" controls playsInline preload="none" poster={media.poster} aria-label={media.title}>
          <source src={media.src} />
        </video>
      ) : (
        <Image className="module-media-content" src={media.src} alt={media.alt} width={1600} height={1000} sizes="(max-width: 720px) 100vw, 70vw" />
      )
    ) : (
      <div className="media-browser">
        <div className="media-browser-top"><span/><span/><span/><b>app.rederp.com</b></div>
        <div className="media-placeholder"><strong>صورة شاشة {title}</strong><span>ضع هنا Screenshot حقيقي من النظام</span><small>PNG / WEBP · 1600 × 1000</small></div>
      </div>
    )}
  </div></Localized>;
}
