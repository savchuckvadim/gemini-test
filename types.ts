export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'LED' | 'HPS' | 'Kits' | 'Accessories';
  wattage: number;
  spectrum: string;
  coverage: string; // e.g., "1.2m x 1.2m"
  image: string;
  shortDescription: string;
  fullDescription: string;
  manufacturer: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface SeoResult {
  title: string;
  metaDescription: string;
  productDescriptionSpanish: string;
  keywords: string[];
  blogPostIdea: string;
}