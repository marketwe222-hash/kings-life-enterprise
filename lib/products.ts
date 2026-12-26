// lib/products.ts — the products the site started with.
// They are copied into the database the first time an admin opens
// Dashboard > Products. From then on they are managed there, not here.

import type { Media } from "./media";

export type StarterProduct = {
  /** Web address of the product: /products/<id> */
  id: string;
  category: string;
  emoji: string;
  name: string;
  tagline: string;
  description: string;
  variants: string[];
  badge?: string;
  unit: string;
  minOrder: string;
  /** See photo() in lib/images.ts */
  image: string;
};

export const categories = [
  { key: "all", label: "All Products", emoji: "🌿" },
  { key: "poultry", label: "Poultry", emoji: "🐔" },
  { key: "plantations", label: "Plantain & Cassava", emoji: "🌾" },
  { key: "nurseries", label: "Seedlings", emoji: "🌱" },
  { key: "fertilizer", label: "Fertilizer", emoji: "♻️" },
  { key: "processed", label: "Processed Foods", emoji: "🧺" },
  { key: "consultancy", label: "Consultancy", emoji: "📋" },
];

export const products: StarterProduct[] = [
  {
    id: "broiler-chicken",
    category: "poultry",
    emoji: "🐔",
    name: "Broiler Chickens",
    tagline: "Farm-fresh, organically raised",
    description:
      "Our broilers are raised free-range on organic feed with no growth hormones or antibiotics. Available live or dressed, delivered to your door or for farm pickup.",
    variants: ["Live Bird", "Dressed (whole)", "Cut parts"],
    badge: "Best Seller",
    unit: "Per bird",
    minOrder: "5 birds",
    image: "photo-1589922583749-6b8473a85048",
  },
  {
    id: "farm-eggs",
    category: "poultry",
    emoji: "🥚",
    name: "Free-Range Eggs",
    tagline: "Rich yolk, full nutrition",
    description:
      "Collected daily from our free-range layers. Deep golden yolks, superior taste and nutrition — no caging, no stress, no compromise.",
    variants: ["Tray of 30", "Crate of 360"],
    unit: "Per tray / crate",
    minOrder: "1 tray",
    image: "egg-trays",
  },
  {
    id: "day-old-chicks",
    category: "poultry",
    emoji: "🐣",
    name: "Day-Old Chicks",
    tagline: "Vaccinated & certified",
    description:
      "Healthy, vaccinated day-old chicks from high-performing parent stock. Ideal for small-scale farmers starting or expanding their poultry operations.",
    variants: ["Broiler chicks", "Layer chicks"],
    unit: "Per chick",
    minOrder: "50 chicks",
    image: "photo-1588433548732-cfaca6a7022f",
  },
  {
    id: "plantain",
    category: "plantations",
    emoji: "🍌",
    name: "Fresh Plantains",
    tagline: "Sun-ripened from our plantation",
    description:
      "Harvested at peak ripeness from our chemical-free plantain groves. Available green (cooking) or semi-ripe. Bulk supply for households, restaurants, and traders.",
    variants: ["Green (cooking)", "Semi-ripe", "Mixed bunch"],
    badge: "Organic",
    unit: "Per bunch / kg",
    minOrder: "10 bunches",
    image: "plantain-harvest-motorbike",
  },
  {
    id: "cassava",
    category: "plantations",
    emoji: "🥔",
    name: "Fresh Cassava",
    tagline: "Starchy, versatile, farm-direct",
    description:
      "Premium-quality cassava tubers grown on rich Cameroonian soil. Suitable for household cooking, food processing, and industrial starch production.",
    variants: ["Fresh tubers", "Processed chunks"],
    unit: "Per kg / sack",
    minOrder: "1 sack (50 kg)",
    image: "photo-1757283961570-682154747d9c",
  },
  {
    id: "plantain-suckers",
    category: "nurseries",
    emoji: "🌿",
    name: "Plantain Suckers",
    tagline: "Certified, disease-free planting material",
    description:
      "High-yield, disease-resistant plantain suckers from our certified nursery. Supplied with planting guidance for optimal establishment.",
    variants: ["Sword suckers", "Water suckers", "Tissue culture"],
    badge: "Certified",
    unit: "Per sucker",
    minOrder: "20 suckers",
    image: "photo-1691755603251-4588dfb7a8f1",
  },
  {
    id: "vegetable-seedlings",
    category: "nurseries",
    emoji: "🌱",
    name: "Vegetable Seedlings",
    tagline: "Healthy starts for your garden",
    description:
      "Robust seedlings of tomatoes, peppers, leafy greens, and more — germinated under controlled conditions for fast, healthy transplanting.",
    variants: ["Tomato", "Pepper", "Leafy greens", "Mixed tray"],
    unit: "Per tray / piece",
    minOrder: "1 tray (50 seedlings)",
    image: "vegetable-beds",
  },
  {
    id: "fruit-tree-saplings",
    category: "nurseries",
    emoji: "🌳",
    name: "Fruit Tree Saplings",
    tagline: "Invest in years of harvest",
    description:
      "Grafted and budded avocado, citrus, mango, and pawpaw saplings. Early-bearing varieties selected for Cameroonian climate and soil conditions.",
    variants: ["Avocado", "Citrus", "Mango", "Pawpaw"],
    unit: "Per sapling",
    minOrder: "5 saplings",
    image: "checking-nursery-seedlings",
  },
  {
    id: "organic-compost",
    category: "fertilizer",
    emoji: "♻️",
    name: "Organic Compost",
    tagline: "Nature's best soil builder",
    description:
      "Rich, fully matured compost produced from our farm's organic waste. Improves soil structure, water retention, and microbial activity — zero chemicals.",
    variants: ["5 kg bag", "25 kg sack", "Bulk (per ton)"],
    badge: "Eco-Friendly",
    unit: "Per bag / sack",
    minOrder: "1 sack (25 kg)",
    image: "photo-1584747420644-5c767eebcbe6",
  },
  {
    id: "poultry-manure",
    category: "fertilizer",
    emoji: "🌾",
    name: "Processed Poultry Manure",
    tagline: "High-nitrogen organic fertilizer",
    description:
      "Dried, processed poultry manure — a natural, high-nitrogen fertilizer ideal for vegetable gardens, plantations, and smallholder farms.",
    variants: ["Dried granules", "Composted blend"],
    unit: "Per sack (50 kg)",
    minOrder: "2 sacks",
    image: "photo-1784285142743-71b20648d416",
  },
  {
    id: "smoked-chicken",
    category: "processed",
    emoji: "🍗",
    name: "Smoked Chicken",
    tagline: "Traditional smoking, premium taste",
    description:
      "Our whole broilers smoked using traditional wood-smoking methods. Long shelf life, intense flavour — perfect for households and catering businesses.",
    variants: ["Whole bird", "Half bird", "Pieces"],
    unit: "Per bird / kg",
    minOrder: "3 birds",
    image: "photo-1630564510761-a560db92a09b",
  },
  {
    id: "cassava-flour",
    category: "processed",
    emoji: "🧺",
    name: "Cassava Flour",
    tagline: "Stone-ground, naturally gluten-free",
    description:
      "Fine-milled cassava flour processed on-farm for freshness. Ideal for baking, fufu, and local recipes. Gluten-free and naturally nutritious.",
    variants: ["1 kg pack", "5 kg bag", "25 kg sack"],
    badge: "New",
    unit: "Per pack / bag",
    minOrder: "5 × 1 kg packs",
    image: "photo-1630926732882-880981e40fe0",
  },
  {
    id: "starter-consult",
    category: "consultancy",
    emoji: "📋",
    name: "Starter Farm Plan",
    tagline: "For new farmers getting started",
    description:
      "A full-day on-site visit + written farm plan covering layout, crop/livestock selection, budget, and first-season roadmap. Ideal for anyone starting a farm from scratch.",
    variants: ["On-site visit", "Remote (video call)"],
    unit: "Per engagement",
    minOrder: "1 session",
    image: "preparing-new-land",
  },
  {
    id: "growth-consult",
    category: "consultancy",
    emoji: "📈",
    name: "Farm Growth Package",
    tagline: "Scale your existing operation",
    description:
      "3-month advisory retainer with monthly farm visits, performance reporting, market linkages, and access to our farmer network. Best for farms ready to scale.",
    variants: ["Monthly retainer", "Quarterly package"],
    badge: "Popular",
    unit: "Per month / quarter",
    minOrder: "1 month",
    image: "field-survey",
  },
];

/** A product as the public pages show it. */
export type Product = {
  /** Web address of the product: /products/<slug> */
  slug: string;
  category: string;
  categoryLabel: string;
  emoji: string;
  name: string;
  tagline: string;
  description: string;
  variants: string[];
  badge: string | null;
  unit: string | null;
  minOrder: string | null;
  /** Picture for the card */
  image: string | null;
  /** Everything shown on the product's own page, in order */
  media: Media[];
};
