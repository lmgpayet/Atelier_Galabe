import { MaterialKey } from "./materials";

export type Finition = "Lisse satiné" | "Naturel mat";

export interface Product {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  pricePersonalized: number;
  materials: MaterialKey[];
  finitions: Finition[];
}

export const finitions: Finition[] = ["Lisse satiné", "Naturel mat"];

export const products: Product[] = [
  {
    slug: "le-galet",
    name: "Le Galet",
    tagline: "Vide-poche minéral",
    description:
      "Un vide-poche minéral façonné à la main, idéal pour poser bijoux, clés ou petits souvenirs du quotidien.",
    price: 29,
    pricePersonalized: 36,
    materials: ["roche", "sable", "lagon", "corail", "terracotta"],
    finitions,
  },
  {
    slug: "le-plateau",
    name: "Le Plateau",
    tagline: "Plateau décoratif",
    description:
      "Un plateau décoratif pour bougie, bijoux, salle de bain ou coin rituel — une pièce qui accompagne vos instants de calme.",
    price: 39,
    pricePersonalized: 46,
    materials: ["roche", "sable", "lagon", "corail", "terracotta"],
    finitions,
  },
  {
    slug: "lecrin",
    name: "L'Écrin",
    tagline: "Pièce décorative",
    description:
      "Une petite pièce décorative à offrir ou à garder, inspirée des textures naturelles de La Réunion.",
    price: 34,
    pricePersonalized: 42,
    materials: ["roche", "sable", "lagon", "corail", "terracotta"],
    finitions,
  },
];

export const productBySlug = (slug: string) =>
  products.find((p) => p.slug === slug);
