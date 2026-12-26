"use client";

import { useState } from "react";
import { MediaThumb } from "@/components/dashboard/media-thumb";
import type { Media } from "@/lib/media";

/** The large photo or video, with small ones below to switch between. */
export function ProductMedia({ media, name }: { media: Media[]; name: string }) {
  const [index, setIndex] = useState(0);
  const current = media[index] ?? media[0];
  const shape = "aspect-[4/3] w-full lg:aspect-square lg:max-h-[calc(100vh-16rem)]";

  return (
    <>
      {current.video ? (
        <video
          key={current.id}
          src={current.url}
          poster={current.poster ?? undefined}
          controls
          playsInline
          preload="metadata"
          aria-label={`Video of ${name}`}
          className={`${shape} bg-black object-contain`}
        />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={current.url} alt={current.alt || name} className={`${shape} object-cover`} />
      )}
      {media.length > 1 && (
        <ul className="flex gap-3 overflow-x-auto p-3">
          {media.map((m, i) => (
            <li key={m.id} className="shrink-0">
              <button
                type="button"
                aria-label={`Show ${m.video ? "video" : "photo"} ${i + 1}`}
                aria-current={i === index}
                onClick={() => setIndex(i)}
                className={`block h-20 w-24 overflow-hidden rounded-xl border-2 ${
                  i === index ? "border-[var(--color-primary-600)]" : "border-transparent opacity-75 hover:opacity-100"
                }`}
              >
                <MediaThumb media={{ ...m, alt: "" }} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
