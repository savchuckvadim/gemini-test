import React, { useState } from 'react';
import { Product, SeoResult } from '../types';
import { generateProductSeo } from '../services/geminiService';
import { Bot, Save, Copy, Loader2, FileText, Tags } from 'lucide-react';

interface AdminProps {
  products: Product[];
}

export const Admin: React.FC<AdminProps> = ({ products }) => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(false);
  const [seoResult, setSeoResult] = useState<SeoResult | null>(null);

  const handleGenerateSeo = async () => {
    if (!selectedProduct) return;
    
    setLoading(true);
    setSeoResult(null);
    try {
      const result = await generateProductSeo(selectedProduct);
      setSeoResult(result);
    } catch (error) {
      alert("Error generating content. Check console/API Key.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-24 min-h-screen bg-brand-black pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-display font-bold text-white mb-8 flex items-center">
          <Bot className="mr-3 text-brand-green" />
          Admin: Generador SEO con Google AI
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Product List */}
          <div className="bg-brand-dark rounded-xl border border-white/5 p-6 h-fit">
            <h2 className="text-xl font-bold text-white mb-4">Seleccionar Producto</h2>
            <div className="space-y-2 max-h-[600px] overflow-y-auto pr-2">
              {products.map(p => (
                <button
                  key={p.id}
                  onClick={() => {
                    setSelectedProduct(p);
                    setSeoResult(null);
                  }}
                  className={`w-full text-left p-3 rounded-lg transition-colors border ${
                    selectedProduct?.id === p.id 
                      ? 'bg-brand-green/10 border-brand-green text-white' 
                      : 'bg-white/5 border-transparent text-gray-400 hover:bg-white/10'
                  }`}
                >
                  <div className="font-medium">{p.name}</div>
                  <div className="text-xs opacity-70">{p.manufacturer}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Generator Area */}
          <div className="lg:col-span-2 space-y-6">
            {!selectedProduct ? (
              <div className="bg-brand-dark rounded-xl border border-white/5 p-12 text-center text-gray-500">
                Selecciona un producto a la izquierda para comenzar.
              </div>
            ) : (
              <>
                <div className="bg-brand-dark rounded-xl border border-white/5 p-6">
                  <div className="flex justify-between items-center mb-6">
                    <div>
                       <h2 className="text-xl font-bold text-white">Generar Contenido</h2>
                       <p className="text-sm text-gray-400">Usando modelo: gemini-2.5-flash</p>
                    </div>
                    <button
                      onClick={handleGenerateSeo}
                      disabled={loading}
                      className="bg-brand-green text-brand-black font-bold px-6 py-2 rounded-lg hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                    >
                      {loading ? <Loader2 className="animate-spin mr-2 h-4 w-4"/> : <Bot className="mr-2 h-4 w-4"/>}
                      {loading ? 'Pensando...' : 'Generar SEO'}
                    </button>
                  </div>

                  {seoResult && (
                    <div className="space-y-6 animate-fade-in">
                      {/* Meta Tags */}
                      <div className="space-y-4">
                        <div className="bg-black/30 p-4 rounded-lg border border-white/10">
                          <label className="text-xs text-brand-green uppercase font-bold block mb-1">Meta Title</label>
                          <div className="text-white text-lg font-medium">{seoResult.title}</div>
                        </div>
                        <div className="bg-black/30 p-4 rounded-lg border border-white/10">
                          <label className="text-xs text-brand-green uppercase font-bold block mb-1">Meta Description</label>
                          <div className="text-gray-300">{seoResult.metaDescription}</div>
                        </div>
                      </div>

                      {/* Keywords */}
                      <div className="bg-black/30 p-4 rounded-lg border border-white/10">
                         <label className="text-xs text-brand-green uppercase font-bold block mb-2 flex items-center">
                            <Tags className="h-3 w-3 mr-1" /> Keywords
                         </label>
                         <div className="flex flex-wrap gap-2">
                           {seoResult.keywords.map((kw, i) => (
                             <span key={i} className="bg-white/10 text-gray-300 px-2 py-1 rounded text-sm">#{kw}</span>
                           ))}
                         </div>
                      </div>

                      {/* Product Description */}
                      <div className="bg-black/30 p-4 rounded-lg border border-white/10">
                        <label className="text-xs text-brand-green uppercase font-bold block mb-2 flex items-center">
                            <FileText className="h-3 w-3 mr-1" /> Descripción Detallada (HTML)
                        </label>
                        <div 
                          className="text-gray-300 prose prose-invert prose-sm max-w-none border-l-2 border-brand-green/30 pl-4"
                          dangerouslySetInnerHTML={{ __html: seoResult.productDescriptionSpanish }} 
                        />
                      </div>

                      {/* Blog Idea */}
                      <div className="bg-gradient-to-r from-brand-green/10 to-transparent p-4 rounded-lg border border-brand-green/20">
                         <label className="text-xs text-brand-green uppercase font-bold block mb-1">Idea para Blog Post</label>
                         <div className="text-white italic">"{seoResult.blogPostIdea}"</div>
                      </div>

                      <div className="flex justify-end pt-4">
                        <button className="text-gray-400 hover:text-white flex items-center text-sm" onClick={() => alert("Copied to clipboard!")}>
                          <Copy className="h-4 w-4 mr-2" /> Copiar todo al portapapeles
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};