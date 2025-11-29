import React from 'react';
import { Product } from '../../shared/types';
import { Button } from '../../shared/ui/Button';
import { ShoppingCart } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onClick: () => void;
  onAddToCart: (e: React.MouseEvent) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onClick, onAddToCart }) => {
  return (
    <div 
      className="group bg-brand-dark rounded-xl overflow-hidden border border-white/5 hover:border-brand-green/40 transition-all duration-300 flex flex-col h-full hover:-translate-y-1"
      onClick={onClick}
    >
      <div className="aspect-square bg-white/5 relative overflow-hidden cursor-pointer">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
        />
        <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md text-white text-xs font-mono px-2 py-1 rounded">
          {product.wattage}W
        </div>
      </div>
      
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <span className="text-xs font-mono text-brand-green bg-brand-green/10 px-2 py-1 rounded uppercase tracking-wider">
            {product.category}
          </span>
        </div>
        
        <h3 className="text-lg font-bold text-white mb-2 group-hover:text-brand-green transition-colors">
          {product.name}
        </h3>
        
        <p className="text-gray-400 text-sm mb-4 line-clamp-2 flex-1">{product.shortDescription}</p>
        
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
          <span className="text-xl font-bold text-white">{product.price}€</span>
          <Button 
            variant="secondary" 
            className="!py-2 !px-3"
            onClick={(e) => { e.stopPropagation(); onAddToCart(e); }}
            icon={<ShoppingCart className="h-4 w-4" />}
          >
            Añadir
          </Button>
        </div>
      </div>
    </div>
  );
};
