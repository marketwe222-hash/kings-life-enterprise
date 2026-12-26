import { Play } from "lucide-react";
import type { Media } from "@/lib/media";
import { cn } from "@/lib/utils";

/** Small preview of a photo or a video. */
export function MediaThumb({
  media,
  className,
}: {
  media: Pick<Media, "url" | "video" | "poster"> & { alt?: string };
  className?: string;
}) {
  const src = media.video ? media.poster : media.url;
  return (
    <span className="relative block h-full w-full">
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={media.alt ?? ""} loading="lazy" className={cn("h-full w-full object-cover", className)} />
      ) : (
        <video src={media.url} preload="metadata" muted playsInline className={cn("h-full w-full object-cover", className)} />
      )}
      {media.video && (
        <span className="absolute left-3 bottom-3 inline-flex items-center gap-1 rounded-full bg-black/70 px-2.5 py-1 text-xs font-medium text-white">
          <Play size={12} fill="currentColor" /> Video
        </span>
      )}
    </span>
  );
}
