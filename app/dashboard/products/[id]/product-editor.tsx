"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ExternalLink, ImagePlus } from "lucide-react";
import { ImagePicker } from "@/components/dashboard/image-picker";
import { card, errorBox, input, plainButton, primaryButton } from "@/components/dashboard/styles";
import { IMAGE_TYPES, UploadError, uploadImage } from "@/components/dashboard/upload-image";
import { saveProduct } from "../actions";

type Product = {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  categoryId: string;
  badge: string;
  unit: string;
  minOrder: string;
  variants: string[];
  published: boolean;
  image: { id: string; url: string } | null;
};

const NEW = "new";
const label = "block text-sm font-medium text-[var(--color-text)] mb-1.5";
const hint = "mt-1 text-xs text-[var(--color-text-subtle)]";

export function ProductEditor({
  product,
  categories,
}: {
  product: Product | null;
  categories: { id: string; name: string }[];
}) {
  const router = useRouter();
  const [form, setForm] = useState({
    name: product?.name ?? "",
    tagline: product?.tagline ?? "",
    description: product?.description ?? "",
    categoryId: product?.categoryId ?? categories[0]?.id ?? NEW,
    newCategory: "",
    badge: product?.badge ?? "",
    unit: product?.unit ?? "",
    minOrder: product?.minOrder ?? "",
    variants: product?.variants.join("\n") ?? "",
  });
  const [image, setImage] = useState(product?.image ?? null);
  const [busy, setBusy] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");

  const bind = (key: keyof typeof form) => ({
    id: key,
    value: form[key],
    onChange: (e: { target: { value: string } }) =>
      setForm((old) => ({ ...old, [key]: e.target.value })),
    className: input,
  });

  async function run(message: string, work: () => Promise<void>) {
    setError("");
    setNote("");
    setBusy(message);
    try {
      await work();
    } catch (err) {
      setError(err instanceof UploadError ? err.message : "That did not work. Please try again.");
    } finally {
      setBusy("");
    }
  }

  const save = (published: boolean) =>
    run("Saving…", async () => {
      const result = await saveProduct(product?.id ?? null, {
        ...form,
        newCategory: form.categoryId === NEW ? form.newCategory : "",
        variants: form.variants.split("\n"),
        imageId: image?.id ?? null,
        published,
      });
      if (!result.ok) return setError(result.error);
      if (!product) return router.replace("/dashboard/products");
      setNote(published ? "Saved. It is on the site now." : "Saved, and hidden from visitors.");
      setForm((old) => ({ ...old, newCategory: "" }));
      router.refresh();
    });

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link href="/dashboard/products" className={plainButton} aria-label="Back to all products">
            <ArrowLeft size={16} />
          </Link>
          <h1 className="text-2xl font-semibold text-[var(--color-text)]">
            {product ? "Edit product" : "Add product"}
          </h1>
        </div>
        {product?.published && (
          <a href={`/products/${product.slug}`} target="_blank" rel="noopener noreferrer" className={plainButton}>
            <ExternalLink size={14} /> View on site
          </a>
        )}
      </div>

      <div className={`${card} space-y-5 p-6`}>
        <div>
          <span className={label}>Photo</span>
          {image && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={image.url} alt="Product" className="mb-3 aspect-[4/3] w-full max-w-xs rounded-lg object-cover" />
          )}
          <div className="flex flex-wrap gap-2">
            <label className={`${plainButton} cursor-pointer focus-within:ring-2 focus-within:ring-primary-500`}>
              <ImagePlus size={16} /> {image ? "Upload another" : "Upload photo"}
              <input
                type="file"
                accept={IMAGE_TYPES}
                className="sr-only"
                disabled={!!busy}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  e.target.value = "";
                  if (file) run("Uploading the photo…", async () => setImage(await uploadImage(file)));
                }}
              />
            </label>
            <ImagePicker photosOnly disabled={!!busy} onPick={setImage} />
            {image && (
              <button type="button" className={plainButton} onClick={() => setImage(null)}>
                Remove photo
              </button>
            )}
          </div>
        </div>

        <div>
          <label className={label} htmlFor="name">Name</label>
          <input {...bind("name")} maxLength={120} />
        </div>
        <div>
          <label className={label} htmlFor="tagline">Short line under the name (optional)</label>
          <input {...bind("tagline")} maxLength={160} />
        </div>
        <div>
          <label className={label} htmlFor="description">Description</label>
          <textarea {...bind("description")} rows={5} maxLength={5000} />
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className={label} htmlFor="categoryId">Category</label>
            <select {...bind("categoryId")}>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              <option value={NEW}>+ New category</option>
            </select>
          </div>
          {form.categoryId === NEW && (
            <div>
              <label className={label} htmlFor="newCategory">New category name</label>
              <input {...bind("newCategory")} maxLength={60} />
            </div>
          )}
        </div>
        <div>
          <label className={label} htmlFor="variants">Types the customer can choose (optional)</label>
          <textarea {...bind("variants")} rows={3} placeholder={"Live bird\nDressed\nCut parts"} />
          <p className={hint}>One on each line.</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-3">
          <div>
            <label className={label} htmlFor="unit">Sold</label>
            <input {...bind("unit")} maxLength={60} placeholder="Per bird" />
          </div>
          <div>
            <label className={label} htmlFor="minOrder">Minimum order</label>
            <input {...bind("minOrder")} maxLength={60} placeholder="5 birds" />
          </div>
          <div>
            <label className={label} htmlFor="badge">Label on the photo</label>
            <input {...bind("badge")} maxLength={30} placeholder="New" />
          </div>
        </div>
      </div>

      {error && <p role="alert" className={errorBox}>{error}</p>}
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" className={primaryButton} disabled={!!busy} onClick={() => save(true)}>
          {product?.published ? "Save changes" : "Save and show on site"}
        </button>
        <button type="button" className={plainButton} disabled={!!busy} onClick={() => save(false)}>
          {product?.published ? "Save and hide" : "Save, but keep hidden"}
        </button>
        <span role="status" className="text-sm text-[var(--color-text-muted)]">{busy || note}</span>
      </div>
    </div>
  );
}
