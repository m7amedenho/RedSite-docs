import { Localized } from "./localized";
import { Safari } from "@/components/ui/safari";

export type ModuleMedia =
  | { type: "image"; src: string; alt: string }
  | { type: "video"; src: string; poster?: string; title: string };

export function ModuleMediaView({ media, title }: { media?: ModuleMedia; title: string }) {
  return (
    <Localized>
      <div className="system-media">
        {media ? (
          media.type === "video" ? (
            <Safari
              url="redtch.com"
              videoSrc={media.src}
              className="module-safari-frame"
            />
          ) : (
            <Safari
              url="redtch.com"
              imageSrc={media.src}
              alt={media.alt}
              className="module-safari-frame"
            />
          )
        ) : (
          <Safari
            url="redtch.com"
            className="module-safari-frame"
          />
        )}
      </div>
    </Localized>
  );
}
