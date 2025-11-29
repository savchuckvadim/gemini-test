export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'LED' | 'HPS' | 'Kits' | 'Accessories';
  wattage: number;
  spectrum: string;
  coverage: string;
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
  productDescription: string;
  keywords: string[];
  blogPostIdea: string;
  language: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string; // HTML content
  author: string;
  date: string;
  imageUrl: string;
  tags: string[];
  slug: string;
}

export type Language = 'es' | 'en' | 'fr' | 'de';