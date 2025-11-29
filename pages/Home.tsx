import React from 'react';
import { ArrowRight, Zap, Award, Truck } from 'lucide-react';
import { Product } from '../types';

interface HomeProps {
  onNavigate: (page: string) => void;
  featuredProducts: Product[];
  onProductClick: (product: Product) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate, featuredProducts, onProductClick }) => {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <div className="relative h-[80vh] flex items-center overflow-hidden">
        {/* Abstract Background */}
        <div className="absolute inset-0 bg-brand-black">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(74,222,128,0.15),transparent_50%)]"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-green/5 blur-[120px] rounded-full"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-3xl">
            <h1 className="font-display font-bold text-5xl md:text-7xl text-white leading-tight mb-6">
              MÁXIMO RENDIMIENTO <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-green to-emerald-600">
                MÍNIMO CONSUMO
              </span>
            </h1>
            <p className="text-xl text-gray-400 mb-10 max-w-xl">
              La mejor selección de luces LED y HPS para tu cultivo indoor. 
              Envíos rápidos a toda España y soporte técnico especializado.
            </p>
            <button 
              onClick={() => onNavigate('catalog')}
              className="group bg-brand-green text-brand-black px-8 py-4 text-lg font-bold rounded hover:bg-white transition-all duration-300 flex items-center"
            >
              VER CATÁLOGO
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="bg-brand-dark py-20 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6 bg-white/5 rounded-lg border border-white/5 hover:border-brand-green/30 transition-colors">
              <div className="inline-flex p-4 rounded-full bg-brand-green/10 text-brand-green mb-4">
                <Zap className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Alta Eficiencia</h3>
              <p className="text-gray-400">Hasta 3.0 µmol/J. Reduce tu factura de luz mientras aumentas la producción de resina.</p>
            </div>
            <div className="p-6 bg-white/5 rounded-lg border border-white/5 hover:border-brand-green/30 transition-colors">
              <div className="inline-flex p-4 rounded-full bg-brand-green/10 text-brand-green mb-4">
                <Truck className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Envío 24/48h</h3>
              <p className="text-gray-400">Envíos discretos y rápidos desde nuestros almacenes en la península.</p>
            </div>
            <div className="p-6 bg-white/5 rounded-lg border border-white/5 hover:border-brand-green/30 transition-colors">
              <div className="inline-flex p-4 rounded-full bg-brand-green/10 text-brand-green mb-4">
                <Award className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Garantía Premium</h3>
              <p className="text-gray-400">3 a 5 años de garantía directa con el fabricante en todos nuestros paneles LED.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Products Preview */}
      <div className="py-24 bg-brand-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-display font-bold text-white">Destacados</h2>
              <p className="text-gray-400 mt-2">Los favoritos de los cultivadores españoles</p>
            </div>
            <button onClick={() => onNavigate('catalog')} className="text-brand-green font-medium hover:text-white transition-colors">
              Ver todo &rarr;
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.slice(0, 3).map((product) => (
              <div 
                key={product.id}
                onClick={() => onProductClick(product)}
                className="group cursor-pointer bg-brand-dark rounded-xl overflow-hidden border border-white/5 hover:border-brand-green/50 transition-all duration-300"
              >
                <div className="aspect-square relative overflow-hidden bg-white/5">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                  />
                  <div className="absolute top-4 right-4 bg-brand-green text-brand-black font-bold px-3 py-1 rounded text-sm">
                    {product.wattage}W
                  </div>
                </div>
                <div className="p-6">
                  <div className="text-xs text-brand-green mb-2 font-mono uppercase">{product.manufacturer}</div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-brand-green transition-colors">{product.name}</h3>
                  <p className="text-gray-400 text-sm mb-4 line-clamp-2">{product.shortDescription}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-white">{product.price}€</span>
                    <span className="text-sm text-gray-500">Ver detalles</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};