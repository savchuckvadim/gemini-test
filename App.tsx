import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Catalog } from './pages/Catalog';
import { ProductDetail } from './pages/ProductDetail';
import { Admin } from './pages/Admin';
import { PRODUCTS } from './services/mockData';
import { Product, CartItem } from './types';
import { X, Trash2, Plus, Minus } from 'lucide-react';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Navigation Logic
  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setCurrentPage('product-detail');
    window.scrollTo(0, 0);
  };

  // Cart Logic
  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQ = item.quantity + delta;
        return newQ > 0 ? { ...item, quantity: newQ } : item;
      }
      return item;
    }));
  };

  const cartTotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  // Render Page
  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={handleNavigate} featuredProducts={PRODUCTS} onProductClick={handleProductClick} />;
      case 'catalog':
        return <Catalog products={PRODUCTS} onProductClick={handleProductClick} onAddToCart={addToCart} />;
      case 'product-detail':
        return selectedProduct ? <ProductDetail product={selectedProduct} onAddToCart={addToCart} onBack={() => handleNavigate('catalog')} /> : <Catalog products={PRODUCTS} onProductClick={handleProductClick} onAddToCart={addToCart} />;
      case 'admin':
        return <Admin products={PRODUCTS} />;
      default:
        return <Home onNavigate={handleNavigate} featuredProducts={PRODUCTS} onProductClick={handleProductClick} />;
    }
  };

  return (
    <div className="bg-brand-black min-h-screen text-gray-200 font-sans selection:bg-brand-green selection:text-brand-black">
      <Header 
        cartCount={cartCount} 
        onOpenCart={() => setIsCartOpen(true)}
        onNavigate={handleNavigate}
        currentPage={currentPage}
      />
      
      <main>
        {renderPage()}
      </main>

      <Footer />

      {/* Cart Drawer Overlay */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[60] overflow-hidden">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsCartOpen(false)}></div>
          
          <div className="absolute inset-y-0 right-0 max-w-md w-full flex bg-brand-dark border-l border-white/10 shadow-2xl">
            <div className="flex-1 flex flex-col pt-6 pb-6 overflow-hidden">
              <div className="px-6 flex items-start justify-between">
                <h2 className="text-2xl font-display font-bold text-white">Tu Cesta</h2>
                <button onClick={() => setIsCartOpen(false)} className="text-gray-400 hover:text-white">
                  <X className="h-6 w-6" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-6 mt-8">
                {cart.length === 0 ? (
                  <div className="text-center text-gray-500 mt-20">
                    <p>Tu cesta está vacía.</p>
                    <button 
                      onClick={() => { setIsCartOpen(false); handleNavigate('catalog'); }}
                      className="mt-4 text-brand-green hover:underline"
                    >
                      Ver Catálogo
                    </button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {cart.map(item => (
                      <div key={item.id} className="flex bg-white/5 p-3 rounded-lg">
                        <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-md border border-white/10">
                          <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                        </div>
                        <div className="ml-4 flex flex-1 flex-col">
                          <div>
                            <div className="flex justify-between text-base font-medium text-white">
                              <h3>{item.name}</h3>
                              <p className="ml-4">{item.price * item.quantity}€</p>
                            </div>
                            <p className="mt-1 text-sm text-gray-500">{item.manufacturer}</p>
                          </div>
                          <div className="flex flex-1 items-end justify-between text-sm">
                            <div className="flex items-center space-x-2 bg-black/20 rounded px-2">
                              <button onClick={() => updateQuantity(item.id, -1)} className="p-1 hover:text-brand-green"><Minus className="h-3 w-3"/></button>
                              <span className="font-mono">{item.quantity}</span>
                              <button onClick={() => updateQuantity(item.id, 1)} className="p-1 hover:text-brand-green"><Plus className="h-3 w-3"/></button>
                            </div>
                            <button onClick={() => removeFromCart(item.id)} className="font-medium text-red-400 hover:text-red-300">
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="border-t border-white/10 px-6 py-6 bg-brand-black">
                <div className="flex justify-between text-base font-medium text-white mb-4">
                  <p>Subtotal</p>
                  <p>{cartTotal}€</p>
                </div>
                <p className="mt-0.5 text-sm text-gray-500 mb-6">Impuestos y envío calculados al finalizar.</p>
                <button 
                  disabled={cart.length === 0}
                  className="w-full flex items-center justify-center rounded-md border border-transparent bg-brand-green px-6 py-3 text-base font-bold text-brand-black shadow-sm hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  onClick={() => alert("Checkout Mock: Redirecting to payment gateway...")}
                >
                  Tramitar Pedido
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;