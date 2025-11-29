import { useEffect } from 'react';

interface SeoProps {
  title: string;
  description: string;
  image?: string;
  type?: 'website' | 'product';
}

export const useSeo = ({ title, description, image, type = 'website' }: SeoProps) => {
  useEffect(() => {
    // Update Title
    document.title = `${title} | Luminaria Verde`;

    // Helper to update meta tags
    const updateMeta = (name: string, content: string) => {
      let element = document.querySelector(`meta[name="${name}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute('name', name);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    const updateOg = (property: string, content: string) => {
      let element = document.querySelector(`meta[property="${property}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute('property', property);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // Standard SEO
    updateMeta('description', description);

    // Open Graph (Facebook, LinkedIn, etc)
    updateOg('og:title', title);
    updateOg('og:description', description);
    updateOg('og:type', type);
    if (image) updateOg('og:image', image);

    // Twitter Card
    updateMeta('twitter:card', 'summary_large_image');
    updateMeta('twitter:title', title);
    updateMeta('twitter:description', description);
    if (image) updateMeta('twitter:image', image);

  }, [title, description, image, type]);
};