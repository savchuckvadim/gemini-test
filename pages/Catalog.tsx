import React, { useState } from 'react';
import { Product } from '../types';
import { SlidersHorizontal } from 'lucide-react';

interface CatalogProps {
  products: Product[];
  onProductClick: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export const Catalog: React.FC<CatalogProps> = ({ products, onProductClick, onAddToCart }) => {
  const [filterCategory, setFilterCategory] = useState<string>('All');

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
            <p className="text-gray-400">Encuentra la luz perfecta para tu espacio.</p>
          </div>

          <div className="mt-4 md:mt-0 flex items-center space-x-4 overflow-x-auto pb-2 md:pb-0">
            <SlidersHorizontal className="text-gray-500 h-5 w-5" />
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  filterCategory === cat 
                    ? 'bg-brand-green text-brand-black' 
                    : 'bg-brand-dark text-gray-300 hover:bg-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div 
              key={product.id}
              className="bg-brand-dark rounded-xl overflow-hidden border border-white/5 hover:border-brand-green/40 transition-all duration-300 flex flex-col h-full"
            >
              <div 
                className="aspect-square bg-white/5 relative overflow-hidden cursor-pointer group"
                onClick={() => onProductClick(product)}
              >
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                />
              </div>
              
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-mono text-brand-green bg-brand-green/10 px-2 py-1 rounded">{product.category}</span>
                  {product.wattage > 0 && <span className="text-xs text-gray-500">{product.wattage}W</span>}
                </div>
                
                <h3 
                  className="text-lg font-bold text-white mb-2 cursor-pointer hover:text-brand-green transition-colors"
                  onClick={() => onProductClick(product)}
                >
                  {product.name}
                </h3>
                
                <p className="text-gray-400 text-sm mb-4 line-clamp-2 flex-1">{product.shortDescription}</p>
                
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
                  <span className="text-xl font-bold text-white">{product.price}€</span>
                  <button 
                    onClick={() => onAddToCart(product)}
                    className="bg-white text-brand-black hover:bg-brand-green font-bold text-sm px-4 py-2 rounded transition-colors"
                  >
                    Añadir
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};