"use client";

// components/layout/Gallery.tsx
import { motion } from "framer-motion";
import { useState } from "react";

const gallery = [
  {
    src: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80&auto=format&fit=crop",
    caption: "Maize rows at sunrise",
    span: "col-span-2 row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600&q=80&auto=format&fit=crop",
    caption: "Harvest season",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1560493676-04071c5f467b?w=600&q=80&auto=format&fit=crop",
    caption: "Poultry free-range paddock",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&q=80&auto=format&fit=crop",
    caption: "Nursery seedlings",
    span: "col-span-1 row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=600&q=80&auto=format&fit=crop",
    caption: "Irrigation channels",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&q=80&auto=format&fit=crop",
    caption: "Plantation fields at dusk",
    span: "col-span-2 row-span-1",
  },
];

export function Gallery() {
  const [lightbox, setLightbox] = useState<{
    src: string;
    caption: string;
  } | null>(null);
  return (
    <section className="py-24 px-6" style={{ background: "#f5faf6" }}>
      <div className="max-w-7xl mx-auto">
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
          <p className="text-gray-400 text-sm mt-2">
            Click any photo to expand
          </p>
        </motion.div>

        {/* Bento grid */}
        <div
          className="grid gap-3"
          style={{
            gridTemplateColumns: "repeat(4, 1fr)",
            gridTemplateRows: "repeat(3, 200px)",
          }}
        >
          {gallery.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.5 }}
              onClick={() =>
                setLightbox({ src: img.src, caption: img.caption })
              }
              className={`relative overflow-hidden rounded-2xl cursor-zoom-in group ${img.span}`}
            >
              <motion.img
                src={img.src}
                alt={img.caption}
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300" />
              <div className="absolute inset-0 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-xs font-semibold text-white bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full">
                  {img.caption}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
