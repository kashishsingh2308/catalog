import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RouteState, ActiveTab, Product, CartItem } from './types';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetails from './pages/ProductDetails';
import Contact from './pages/Contact';

export default function App() {
  // Core application states
  const [route, setRoute] = useState<RouteState>({ tab: 'home', params: {} });
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [cart, setCart] = useState<CartItem[]>([]);

  // Client-Side hash-navigation state syncing (bulletproof back/forward workflow)
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash || '#home';
      
      if (hash === '#home') {
        setRoute({ tab: 'home', params: {} });
      } else if (hash === '#products') {
        setRoute({ tab: 'products', params: {} });
      } else if (hash.startsWith('#product/')) {
        const id = hash.replace('#product/', '');
        setRoute({ tab: 'product-details', params: { id } });
      } else if (hash === '#contact') {
        setRoute({ tab: 'contact', params: {} });
      } else {
        setRoute({ tab: 'home', params: {} });
      }
    };

    // First initial trigger on mount
    handleHashChange();

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Utility to handle clean navigation
  const navigateTo = (tab: ActiveTab, params?: { id?: string }) => {
    let hash = `#${tab}`;
    if (tab === 'product-details' && params?.id) {
      hash = `#product/${params.id}`;
    }
    window.location.hash = hash;
  };

  // Cart operations managers
  const handleAddToCart = (product: Product, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return { ...item, quantity: newQty };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Render the current active page
  const renderPage = () => {
    switch (route.tab) {
      case 'home':
        return (
          <Home
            onNavigate={navigateTo}
            onAddToCart={(p) => handleAddToCart(p, 1)}
            onSetCategoryFilter={setCategoryFilter}
          />
        );
      case 'products':
        return (
          <Products
            onNavigate={navigateTo}
            onAddToCart={(p) => handleAddToCart(p, 1)}
            categoryFilter={categoryFilter}
            onSetCategoryFilter={setCategoryFilter}
          />
        );
      case 'product-details':
        return (
          <ProductDetails
            productId={route.params.id || ''}
            onNavigate={navigateTo}
            onAddToCart={handleAddToCart}
          />
        );
      case 'contact':
        return <Contact />;
      default:
        return (
          <Home
            onNavigate={navigateTo}
            onAddToCart={(p) => handleAddToCart(p, 1)}
            onSetCategoryFilter={setCategoryFilter}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50/20 text-gray-800 antialiased selection:bg-gray-900 selection:text-white pb-6" id="app-root-container">
      {/* Dynamic Header */}
      <Navbar
        activeTab={route.tab}
        onNavigate={navigateTo}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveFromCart={handleRemoveFromCart}
        onClearCart={handleClearCart}
      />

      {/* Main Page Layout Wrapper with high visual transitions */}
      <main className="flex-grow mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={route.tab === 'product-details' ? `${route.tab}-${route.params.id}` : route.tab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="w-full"
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Elegant Professional Footer */}
      <footer className="mt-auto border-t border-gray-100 bg-white" id="site-footer">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="space-y-1">
            <span className="font-sans text-xs font-bold text-gray-900">Aura Digital Storefront catalog</span>
            <p className="font-sans text-[11px] text-gray-400">
              Developed as a senior capstone portfolio showcase for engineering internships.
            </p>
          </div>
          <div className="font-sans text-[10px] text-gray-400">
            &copy; {new Date().getFullYear()} Kashish Singh. All Rights Reserved. Fully Responsive Layout.
          </div>
        </div>
      </footer>
    </div>
  );
}
