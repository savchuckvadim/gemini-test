import React from 'react';
import { Product } from '../shared/types';
import { Button } from '../shared/ui/Button';
import { Check, Shield, ArrowLeft, ShoppingCart, Activity } from 'lucide-react';
import { useSeo } from '../shared/lib/useSeo';

interface ProductDetailProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onBack: () => void;
}

export const ProductDetail: React.FC<ProductDetailProps> = ({ product, onAddToCart, onBack }) => {
  useSeo({
    title: product.name,
    description: product.shortDescription,
    image: product.image,
    type: 'product'
  });

  return (
    <div className="pt-24 min-h-screen bg-brand-black pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <button 
          onClick={onBack}
          className="flex items-center text-gray-400 hover:text-white mb-8 transition-colors font-medium"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Volver al catálogo
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Image Side */}
          <div className="space-y-6">
            <div className="aspect-square bg-brand-dark rounded-2xl overflow-hidden border border-white/5 relative group">
               <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-brand-green text-brand-black font-bold px-3 py-1 rounded text-sm shadow-lg">
                    {product.category}
                  </span>
                </div>
            </div>
            <div className="grid grid-cols-4 gap-4">
              {[1,2,3,4].map((i) => (
                <div key={i} className="aspect-square bg-brand-dark rounded-xl border border-white/5 opacity-60 hover:opacity-100 cursor-pointer overflow-hidden transition-opacity">
                   <img src={`https://picsum.photos/seed/thumb${i}${product.id}/200/200`} className="w-full h-full object-cover"/>
                </div>
              ))}
            </div>
          </div>

          {/* Info Side */}
          <div className="flex flex-col h-full justify-center">
            <div className="mb-4">
              <span className="text-brand-green font-mono font-bold tracking-widest text-sm uppercase bg-brand-green/10 px-2 py-1 rounded">
                {product.manufacturer}
              </span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-6 leading-tight">
              {product.name}
            </h1>
            
            <div className="flex items-center mb-8 space-x-6 border-b border-white/10 pb-8">
               <span className="text-4xl font-bold text-white">{product.price}€</span>
               <div className="flex items-center text-green-400 text-sm font-bold bg-green-400/10 px-3 py-1 rounded-full">
                  <span className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></span>
                  En Stock (Envío 24h)
               </div>
            </div>

            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              {product.fullDescription}
            </p>

            <div className="bg-white/5 p-6 rounded-2xl border border-white/5 mb-8 backdrop-blur-sm">
              <h3 className="text-white font-bold mb-4 flex items-center">
                <Activity className="mr-2 h-5 w-5 text-brand-green" /> Especificaciones Técnicas
              </h3>
              <div className="grid grid-cols-2 gap-y-4 text-sm">
                <div className="text-gray-500">Potencia Real</div>
                <div className="text-white font-mono font-bold">{product.wattage}W</div>
                
                <div className="text-gray-500">Espectro</div>
                <div className="text-white">{product.spectrum}</div>
                
                <div className="text-gray-500">Cobertura Óptima</div>
                <div className="text-white">{product.coverage}</div>

                <div className="text-gray-500">Driver</div>
                <div className="text-white">MeanWell / Inventronics</div>
              </div>
            </div>

            <Button 
              onClick={() => onAddToCart(product)}
              className="w-full text-lg py-6 mb-8"
              icon={<ShoppingCart className="h-5 w-5" />}
            >
              AÑADIR A LA CESTA
            </Button>

            <div className="grid grid-cols-2 gap-4 text-sm text-gray-400">
              <div className="flex items-center">
                <div className="bg-brand-green/10 p-1 rounded-full mr-3">
                  <Check className="h-3 w-3 text-brand-green" />
                </div>
                Envío Discreto y Asegurado
              </div>
              <div className="flex items-center">
                 <div className="bg-brand-green/10 p-1 rounded-full mr-3">
                  <Shield className="h-3 w-3 text-brand-green" />
                </div>
                Garantía Europea 3 Años
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};