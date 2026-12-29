import type { ProductCategory } from "@/types/product";

interface Category {
  id: ProductCategory;
  name: string;
  description: string;
}

export const categories: Category[] = [
  {
    id: "fruits",
    name: "Fruits",
    description: "Sweet and refreshing fruits.",
  },
  {
    id: "vegetables",
    name: "Vegetables",
    description: "Fresh ingredients for every meal.",
  },
  {
    id: "herbs-greens",
    name: "Herbs & Greens",
    description: "A little extra freshness.",
  },
];