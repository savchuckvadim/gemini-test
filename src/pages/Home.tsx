import React from 'react';
import { ArrowRight, Zap, Award, Truck } from 'lucide-react';
import { Product } from '../shared/types';
import { ProductCard } from '../entities/product/ProductCard';
import { Button } from '../shared/ui/Button';
import { useSeo } from '../shared/lib/useSeo';

interface HomeProps {
  onNavigate: (page: string) => void;
  featuredProducts: Product[];
  onProductClick: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate, featuredProducts, onProductClick, onAddToCart }) => {
  useSeo({
    title: 'Grow Shop Online Profesional',
    description: 'Luminaria Verde: Especialistas en iluminación LED para cultivo indoor. Dropshipping y venta directa en España y Europa. Mejores precios en Spider Farmer y GrowTheJungle.',
    image: 'https://picsum.photos/seed/seo/1200/630'
  });

  return (
    <div className="w-full">
      {/* Hero Section */}
      <div className="relative h-[85vh] flex items-center overflow-hidden">
        {/* Abstract Background */}
        <div className="absolute inset-0 bg-brand-black">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(74,222,128,0.08),transparent_60%)]"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-green/5 blur-[120px] rounded-full animate-pulse-slow"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
          <div className="max-w-4xl">
            <div className="inline-block bg-brand-green/10 text-brand-green font-mono text-sm px-3 py-1 rounded mb-6 border border-brand-green/20">
              ENVÍOS A TODA EUROPA 🇪🇺
            </div>
            <h1 className="font-display font-bold text-5xl md:text-8xl text-white leading-[0.9] mb-8">
              CULTIVA EL <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-green via-emerald-400 to-emerald-700">
                FUTURO
              </span>
            </h1>
            <p className="text-xl text-gray-400 mb-10 max-w-xl leading-relaxed">
              La plataforma de dropshipping nº1 en España para iluminación hortícola. 
              Tecnología LED de última generación con integración AI para maximizar tu negocio.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={() => onNavigate('catalog')}
                className="text-lg px-8 py-4"
                icon={<ArrowRight className="h-5 w-5" />}
              >
                VER CATÁLOGO
              </Button>
              <Button 
                variant="secondary"
                onClick={() => onNavigate('admin')}
                className="text-lg px-8 py-4"
              >
                AREA PROFESIONAL
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="bg-brand-dark py-24 border-y border-white/5 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              { icon: <Zap className="h-8 w-8" />, title: "Eficiencia Extrema", desc: "Chips Samsung & Osram con hasta 3.1 µmol/J de eficacia." },
              { icon: <Truck className="h-8 w-8" />, title: "Logística Europea", desc: "Almacenes en España, Francia y Alemania. Entrega 48h." },
              { icon: <Award className="h-8 w-8" />, title: "Garantía Profesional", desc: "Soporte técnico directo y garantía de 5 años en drivers." }
            ].map((feature, idx) => (
              <div key={idx} className="group p-8 bg-black/20 rounded-2xl border border-white/5 hover:border-brand-green/30 transition-all hover:-translate-y-1">
                <div className="inline-flex p-4 rounded-full bg-brand-green/5 text-brand-green mb-6 group-hover:bg-brand-green group-hover:text-brand-black transition-colors">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-display font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Products Preview */}
      <div className="py-24 bg-brand-black relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-display font-bold text-white mb-2">Best Sellers</h2>
              <p className="text-gray-400">Los equipos más vendidos este mes.</p>
            </div>
            <button onClick={() => onNavigate('catalog')} className="text-brand-green font-bold hover:text-white transition-colors flex items-center">
              Ver colección completa <ArrowRight className="ml-2 h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.slice(0, 3).map((product) => (
              <ProductCard 
                key={product.id}
                product={product}
                onClick={() => onProductClick(product)}
                onAddToCart={() => onAddToCart(product)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};