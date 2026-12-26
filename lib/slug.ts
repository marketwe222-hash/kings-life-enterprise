/** Turns a title into a web address, adding -2, -3… while it is taken. */
export async function freeSlug(
  title: string,
  find: (slug: string) => Promise<unknown>,
) {
  const base =
    title
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 70)
      .replace(/-+$/, "") || "item";
  for (let n = 1; ; n++) {
    const slug = n === 1 ? base : `${base}-${n}`;
    if (!(await find(slug))) return slug;
  }
}
