"use client";

// components/layout/Gallery.tsx
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Play, X } from "lucide-react";
import type { GalleryPhoto } from "@/lib/gallery";

// Tile shapes on wide screens. The pattern repeats every six photos.
const SHAPES = [
  "md:col-span-2 md:row-span-2",
  "",
  "",
  "md:row-span-2",
  "md:row-span-2",
  "md:col-span-2",
];

export function Gallery({ photos }: { photos: GalleryPhoto[] }) {
  const [lightbox, setLightbox] = useState<GalleryPhoto | null>(null);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setLightbox(null);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox]);

  if (photos.length === 0) return null;

  return (
    <section className="py-24 px-6" style={{ background: "#f5faf6" }}>
      <div className="w-full">
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-3 mb-4">
            <div
              className="h-px w-10"
              style={{ background: "var(--color-accent)" }}
            />
            <span
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color: "var(--color-accent)" }}
            >
              Life on the farm
            </span>
          </div>
          <h2
            className="text-4xl font-black"
            style={{ color: "var(--color-primary-900)" }}
          >
            Farm Gallery
          </h2>
          <p className="text-gray-600 text-sm mt-2">
            Click any photo or video to open it
          </p>
        </motion.div>

        {/* Bento grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[160px] md:auto-rows-[clamp(200px,17vw,320px)] grid-flow-dense gap-3">
          {photos.map((img, i) => (
            <motion.button
              type="button"
              key={img.id}
              aria-label={img.video
                  ? `Play video: ${img.caption || "farm video"}`
                  : `Enlarge photo: ${img.caption || "farm photo"}`}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 6) * 0.07, duration: 0.5 }}
              onClick={() => setLightbox(img)}
              className={`relative overflow-hidden rounded-2xl cursor-zoom-in group ${SHAPES[i % SHAPES.length]}`}
            >
              {img.video && !img.poster ? (
                <video
                  src={img.url}
                  preload="metadata"
                  muted
                  playsInline
                  className="h-full w-full object-cover"
                />
              ) : (
                <motion.img
                  src={img.poster ?? img.url}
                  alt={img.caption}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                />
              )}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300" />
              {img.video && (
                <span className="absolute inset-0 z-10 flex items-center justify-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-[var(--color-primary-800)] shadow-lg transition-transform group-hover:scale-110">
                    <Play size={24} fill="currentColor" className="ml-1" />
                  </span>
                </span>
              )}
              <div className="absolute inset-0 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                {img.caption && (
                  <span className="text-xs font-semibold text-white bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full">
                    {img.caption}
                  </span>
                )}
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.caption || (lightbox.video ? "Farm video" : "Farm photo")}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-black/90 p-4 cursor-zoom-out"
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            autoFocus
            aria-label="Close"
            className="absolute right-4 top-4 rounded-full bg-white/15 p-2 text-white hover:bg-white/30"
          >
            <X size={22} />
          </button>
          {lightbox.video ? (
            <video
              src={lightbox.url}
              poster={lightbox.poster ?? undefined}
              controls
              autoPlay
              playsInline
              onClick={(e) => e.stopPropagation()}
              className="max-h-[80vh] max-w-full cursor-auto rounded-xl"
            />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={lightbox.url}
              alt={lightbox.caption}
              className="max-h-[80vh] max-w-full rounded-xl object-contain"
            />
          )}
          {lightbox.caption && (
            <p className="text-sm font-semibold text-white">{lightbox.caption}</p>
          )}
        </div>
      )}
    </section>
  );
}
