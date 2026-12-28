export type ProductUnit = "kg" | "piece" | "pack" | "bunch";

export type ProductCategory = "fruits" | "vegetables" | "herbs-greens";

export interface Product {
  slug: string;
  name: string;
  category: ProductCategory;
  description: string;
  unit: ProductUnit;
  priceCents: number;
  originalPriceCents?: number;
  image?: string;
  packSize?: string;
}