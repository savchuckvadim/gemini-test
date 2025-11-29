import React, { useState, useEffect } from 'react';
import { Product } from '../shared/types';
import { ProductApi } from '../shared/api/products';
import { ProductCard } from '../entities/product/ProductCard';
import { SlidersHorizontal, Loader2 } from 'lucide-react';
import { useSeo } from '../shared/lib/useSeo';

interface CatalogProps {
  onProductClick: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export const Catalog: React.FC<CatalogProps> = ({ onProductClick, onAddToCart }) => {
  useSeo({
    title: 'Catálogo de Luces de Cultivo LED',
    description: 'Explora nuestra gama de paneles LED Full Spectrum, Kits HPS y accesorios de control. Las mejores marcas para tu cultivo indoor.',
  });

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterCategory, setFilterCategory] = useState<string>('All');

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const data = await ProductApi.getAll();
        setProducts(data);
      } catch (e) {
        console.error("Failed to load products");
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const categories = ['All', 'LED', 'HPS', 'Kits', 'Accessories'];

  const filteredProducts = filterCategory === 'All' 
    ? products 
    : products.filter(p => p.category === filterCategory);

  return (
    <div className="pt-24 min-h-screen bg-brand-black pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-display font-bold text-white mb-2">Catálogo</h1>
            <p className="text-gray-400">Iluminación profesional para horticultura técnica.</p>
          </div>

          <div className="mt-4 md:mt-0 flex items-center space-x-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
            <div className="bg-brand-dark p-2 rounded-full border border-white/10 mr-2">
              <SlidersHorizontal className="text-gray-500 h-5 w-5" />
            </div>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all duration-200 ${
                  filterCategory === cat 
                    ? 'bg-brand-green text-brand-black shadow-[0_0_15px_rgba(74,222,128,0.3)]' 
                    : 'bg-brand-dark text-gray-300 border border-white/5 hover:border-brand-green/30 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <Loader2 className="h-12 w-12 text-brand-green animate-spin" />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard 
                key={product.id}
                product={product}
                onClick={() => onProductClick(product)}
                onAddToCart={() => onAddToCart(product)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};