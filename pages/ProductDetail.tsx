import React from 'react';
import { Product } from '../types';
import { Check, Shield, ArrowLeft } from 'lucide-react';

interface ProductDetailProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onBack: () => void;
}

export const ProductDetail: React.FC<ProductDetailProps> = ({ product, onAddToCart, onBack }) => {
  return (
    <div className="pt-24 min-h-screen bg-brand-black pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <button 
          onClick={onBack}
          className="flex items-center text-gray-400 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Volver al catálogo
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Side */}
          <div className="space-y-4">
            <div className="aspect-square bg-brand-dark rounded-2xl overflow-hidden border border-white/5 relative">
               <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {[1,2,3,4].map((i) => (
                <div key={i} className="aspect-square bg-brand-dark rounded-lg border border-white/5 opacity-50 hover:opacity-100 cursor-pointer">
                   {/* Placeholder thumbnails */}
                   <img src={`https://picsum.photos/seed/thumb${i}${product.id}/200/200`} className="w-full h-full object-cover rounded-lg"/>
                </div>
              ))}
            </div>
          </div>

          {/* Info Side */}
          <div>
            <div className="mb-2">
              <span className="text-brand-green font-bold tracking-wider text-sm uppercase">{product.manufacturer}</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">{product.name}</h1>
            <div className="flex items-center mb-6 space-x-4">
               <span className="text-3xl font-bold text-white">{product.price}€</span>
               <span className="bg-brand-green/20 text-brand-green px-3 py-1 rounded text-sm font-bold">En Stock</span>
            </div>

            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              {product.fullDescription}
            </p>

            <div className="bg-brand-dark p-6 rounded-xl border border-white/5 mb-8">
              <h3 className="text-white font-bold mb-4">Especificaciones Técnicas</h3>
              <div className="grid grid-cols-2 gap-y-4 text-sm">
                <div className="text-gray-500">Potencia</div>
                <div className="text-white font-mono">{product.wattage}W</div>
                
                <div className="text-gray-500">Espectro</div>
                <div className="text-white">{product.spectrum}</div>
                
                <div className="text-gray-500">Cobertura</div>
                <div className="text-white">{product.coverage}</div>

                <div className="text-gray-500">Categoría</div>
                <div className="text-white">{product.category}</div>
              </div>
            </div>

            <button 
              onClick={() => onAddToCart(product)}
              className="w-full bg-brand-green text-brand-black font-bold text-xl py-4 rounded-lg hover:bg-white transition-all duration-200 mb-6 shadow-[0_0_20px_rgba(74,222,128,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)]"
            >
              Añadir a la Cesta
            </button>

            <div className="flex items-center space-x-6 text-sm text-gray-400">
              <div className="flex items-center">
                <Check className="h-4 w-4 mr-2 text-brand-green" />
                Envío Gratis
              </div>
              <div className="flex items-center">
                <Shield className="h-4 w-4 mr-2 text-brand-green" />
                3 Años de Garantía
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};