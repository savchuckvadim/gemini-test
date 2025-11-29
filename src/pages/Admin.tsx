import React, { useState, useEffect } from 'react';
import { Product, SeoResult, Language, BlogPost } from '../shared/types';
import { ProductApi } from '../shared/api/products';
import { generateProductSeo, generateBlogPost } from '../shared/api/gemini';
import { Bot, Copy, Loader2, FileText, Tags, Globe, LayoutDashboard, PenTool } from 'lucide-react';
import { Button } from '../shared/ui/Button';

export const Admin: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'products' | 'blog'>('products');
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(false);
  const [seoResult, setSeoResult] = useState<SeoResult | null>(null);
  const [targetLang, setTargetLang] = useState<Language>('es');

  // Blog State
  const [blogTopic, setBlogTopic] = useState('');
  const [generatedPost, setGeneratedPost] = useState<BlogPost | null>(null);

  useEffect(() => {
    ProductApi.getAll().then(setProducts);
  }, []);

  const handleGenerateSeo = async () => {
    if (!selectedProduct) return;
    setLoading(true);
    setSeoResult(null);
    try {
      const result = await generateProductSeo(selectedProduct, targetLang);
      setSeoResult(result);
    } catch (error) {
      alert("Error generating content.");
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateBlog = async () => {
    if (!blogTopic) return;
    setLoading(true);
    setGeneratedPost(null);
    try {
      const post = await generateBlogPost(blogTopic, targetLang);
      setGeneratedPost(post);
      // In a real app, here we would save to DB via NestJS API
      const existing = JSON.parse(localStorage.getItem('luminaria-blog') || '[]');
      localStorage.setItem('luminaria-blog', JSON.stringify([post, ...existing]));
    } catch (error) {
      alert("Error generating blog post.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-24 min-h-screen bg-brand-black pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-center">
          <div>
            <h1 className="text-3xl font-display font-bold text-white flex items-center mb-2">
              <LayoutDashboard className="mr-3 text-brand-green" />
              Backend Dashboard
            </h1>
            <p className="text-gray-400">
              AI Content Studio & Inventory Management
            </p>
          </div>
          <div className="mt-4 md:mt-0 flex space-x-2">
            <button 
              onClick={() => setActiveTab('products')}
              className={`px-4 py-2 rounded-lg font-bold transition-colors ${activeTab === 'products' ? 'bg-brand-green text-brand-black' : 'bg-brand-dark text-gray-400 border border-white/10'}`}
            >
              Product SEO
            </button>
            <button 
              onClick={() => setActiveTab('blog')}
              className={`px-4 py-2 rounded-lg font-bold transition-colors ${activeTab === 'blog' ? 'bg-brand-green text-brand-black' : 'bg-brand-dark text-gray-400 border border-white/10'}`}
            >
              Blog Generator
            </button>
          </div>
        </div>

        {activeTab === 'products' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-4 space-y-6">
               <div className="bg-brand-dark rounded-xl border border-white/5 p-4 h-[600px] flex flex-col">
                <h2 className="text-lg font-bold text-white mb-4 px-2">Inventario</h2>
                <div className="flex-1 overflow-y-auto space-y-2 pr-2 custom-scrollbar">
                  {products.map(p => (
                    <button
                      key={p.id}
                      onClick={() => {
                        setSelectedProduct(p);
                        setSeoResult(null);
                      }}
                      className={`w-full text-left p-3 rounded-lg transition-all border ${
                        selectedProduct?.id === p.id 
                          ? 'bg-brand-green/10 border-brand-green text-white' 
                          : 'bg-white/5 border-transparent text-gray-400 hover:bg-white/10'
                      }`}
                    >
                      <div className="font-bold text-sm">{p.name}</div>
                      <div className="flex justify-between mt-1">
                         <span className="text-xs opacity-70 bg-black/30 px-2 py-0.5 rounded">{p.manufacturer}</span>
                         <span className="text-xs font-mono text-brand-green">{p.price}€</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Main Area */}
            <div className="lg:col-span-8 space-y-6">
              {!selectedProduct ? (
                <div className="bg-brand-dark rounded-xl border border-white/5 h-full flex flex-col items-center justify-center text-gray-500 p-12 border-dashed border-2 border-white/10">
                  <Bot className="h-16 w-16 mb-4 opacity-20" />
                  <p>Selecciona un producto del inventario para comenzar.</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Control Panel */}
                  <div className="bg-brand-dark rounded-xl border border-white/5 p-6">
                    <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-6">
                      <div>
                         <h2 className="text-xl font-bold text-white flex items-center">
                           <Bot className="mr-2 text-brand-green" /> SEO Generator
                         </h2>
                         <p className="text-sm text-gray-400">Genera contenido multilingüe.</p>
                      </div>
                      
                      <div className="flex items-center space-x-3">
                        <div className="relative">
                          <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                          <select 
                            value={targetLang}
                            onChange={(e) => setTargetLang(e.target.value as Language)}
                            className="pl-10 pr-4 py-2 bg-black/30 border border-white/10 rounded-lg text-white text-sm focus:border-brand-green outline-none"
                          >
                            <option value="es">🇪🇸 ES</option>
                            <option value="en">🇬🇧 EN</option>
                            <option value="fr">🇫🇷 FR</option>
                            <option value="de">🇩🇪 DE</option>
                          </select>
                        </div>

                        <Button
                          onClick={handleGenerateSeo}
                          isLoading={loading}
                          className="min-w-[140px]"
                        >
                          Generar
                        </Button>
                      </div>
                    </div>

                    {seoResult && (
                      <div className="space-y-6 animate-fade-in border-t border-white/5 pt-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="bg-black/30 p-4 rounded-lg border border-white/10">
                            <label className="text-xs text-brand-green uppercase font-bold block mb-1">Title</label>
                            <div className="text-white font-medium text-sm">{seoResult.title}</div>
                          </div>
                          <div className="bg-black/30 p-4 rounded-lg border border-white/10">
                            <label className="text-xs text-brand-green uppercase font-bold block mb-1">Keywords</label>
                            <div className="flex flex-wrap gap-2 mt-1">
                               {seoResult.keywords.map((kw, i) => (
                                 <span key={i} className="text-xs text-gray-400">#{kw}</span>
                               ))}
                             </div>
                          </div>
                        </div>

                        <div className="bg-black/30 p-6 rounded-lg border border-white/10 relative">
                          <div className="flex justify-between items-center mb-4">
                             <label className="text-xs text-brand-green uppercase font-bold flex items-center">
                                <FileText className="h-3 w-3 mr-1" /> Description (HTML)
                             </label>
                          </div>
                          <div 
                            className="text-gray-300 prose prose-invert prose-sm max-w-none border-l-2 border-brand-green/20 pl-4"
                            dangerouslySetInnerHTML={{ __html: seoResult.productDescription }} 
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* Blog Generator Tab */
          <div className="max-w-4xl mx-auto">
             <div className="bg-brand-dark rounded-xl border border-white/5 p-8">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
                  <PenTool className="mr-3 text-brand-green" /> AI Article Writer
                </h2>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Tema del artículo / Topic</label>
                    <input 
                      type="text" 
                      value={blogTopic}
                      onChange={(e) => setBlogTopic(e.target.value)}
                      placeholder="Ej: Cómo mejorar la producción de resina con luz UV..."
                      className="w-full bg-black/30 border border-white/10 rounded-lg p-4 text-white focus:border-brand-green outline-none"
                    />
                  </div>

                  <div className="flex items-center space-x-4">
                     <select 
                        value={targetLang}
                        onChange={(e) => setTargetLang(e.target.value as Language)}
                        className="bg-black/30 border border-white/10 rounded-lg p-3 text-white text-sm"
                      >
                        <option value="es">🇪🇸 Español</option>
                        <option value="en">🇬🇧 English</option>
                        <option value="fr">🇫🇷 Français</option>
                        <option value="de">🇩🇪 Deutsch</option>
                      </select>
                      
                      <Button onClick={handleGenerateBlog} isLoading={loading} className="flex-1">
                        Escribir Artículo (AI)
                      </Button>
                  </div>

                  {generatedPost && (
                    <div className="mt-8 animate-fade-in border-t border-white/5 pt-8">
                       <div className="flex justify-between items-center mb-6">
                          <span className="text-green-400 text-sm font-bold bg-green-400/10 px-3 py-1 rounded-full">Generado & Guardado</span>
                       </div>
                       
                       <div className="bg-black/20 rounded-xl overflow-hidden border border-white/5">
                          <img src={generatedPost.imageUrl} className="w-full h-48 object-cover opacity-50" alt="Blog cover" />
                          <div className="p-8">
                             <h1 className="text-3xl font-display font-bold text-white mb-4">{generatedPost.title}</h1>
                             <div className="flex gap-2 mb-6">
                               {generatedPost.tags.map(t => <span key={t} className="text-xs text-brand-green border border-brand-green/30 px-2 py-1 rounded">#{t}</span>)}
                             </div>
                             <div className="prose prose-invert prose-green max-w-none" dangerouslySetInnerHTML={{__html: generatedPost.content}}></div>
                          </div>
                       </div>
                    </div>
                  )}
                </div>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};