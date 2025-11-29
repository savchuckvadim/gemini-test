import React, { useState, useEffect } from 'react';
import { Header } from './widgets/Header';
import { Footer } from './widgets/Footer';
import { Home } from './pages/Home';
import { Catalog } from './pages/Catalog';
import { ProductDetail } from './pages/ProductDetail';
import { Admin } from './pages/Admin';
import { Checkout } from './pages/Checkout';
import { OrderSuccess } from './pages/OrderSuccess';
import { Blog } from './pages/Blog';
import { CartDrawer } from './features/cart/CartDrawer';
import { Product } from './shared/types';
import { ProductApi } from './shared/api/products';
import { useCart } from './features/cart/useCart';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [products, setProducts] = useState<Product[]>([]);

  // Hook for Persistent Cart
  const { 
    cart, isCartOpen, setIsCartOpen, addToCart, removeFromCart, updateQuantity, clearCart, cartCount, cartTotal 
  } = useCart();

  // Initial Data Load
  useEffect(() => {
    ProductApi.getAll().then(setProducts);
  }, []);

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setCurrentPage('product-detail');
    window.scrollTo(0, 0);
  };

  const handleCheckoutInit = () => {
    setIsCartOpen(false);
    handleNavigate('checkout');
  };

  const handleOrderSuccess = () => {
    clearCart();
    handleNavigate('success');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <Home 
            onNavigate={handleNavigate} 
            featuredProducts={products} 
            onProductClick={handleProductClick} 
            onAddToCart={addToCart}
          />
        );
      case 'catalog':
        return (
          <Catalog 
            onProductClick={handleProductClick} 
            onAddToCart={addToCart} 
          />
        );
      case 'product-detail':
        return selectedProduct ? (
          <ProductDetail 
            product={selectedProduct} 
            onAddToCart={addToCart} 
            onBack={() => handleNavigate('catalog')} 
          />
        ) : <Catalog onProductClick={handleProductClick} onAddToCart={addToCart} />;
      case 'admin':
        return <Admin />;
      case 'blog':
        return <Blog onNavigate={handleNavigate} />;
      case 'checkout':
        return (
          <Checkout 
            cart={cart} 
            total={cartTotal} 
            onSuccess={handleOrderSuccess}
            onNavigate={handleNavigate}
          />
        );
      case 'success':
        return <OrderSuccess onNavigate={handleNavigate} />;
      default:
        return <Home onNavigate={handleNavigate} featuredProducts={products} onProductClick={handleProductClick} onAddToCart={addToCart} />;
    }
  };

  return (
    <div className="bg-brand-black min-h-screen text-gray-200 font-sans selection:bg-brand-green selection:text-brand-black">
      {currentPage !== 'success' && (
        <Header 
          cartCount={cartCount} 
          onOpenCart={() => setIsCartOpen(true)}
          onNavigate={handleNavigate}
          currentPage={currentPage}
        />
      )}
      
      <main>
        {renderPage()}
      </main>

      {currentPage !== 'success' && <Footer />}

      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onRemove={removeFromCart}
        onUpdateQty={updateQuantity}
        onCheckout={handleCheckoutInit}
      />
    </div>
  );
};

export default App;