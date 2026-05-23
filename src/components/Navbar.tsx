import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, ChevronRight, Menu, X, Trash2, Plus, Minus } from 'lucide-react';
import { ActiveTab, CartItem } from '../types';
import { PROFILE } from '../data';

interface NavbarProps {
  activeTab: ActiveTab;
  onNavigate: (tab: ActiveTab, params?: { id?: string }) => void;
  cart: CartItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveFromCart: (productId: string) => void;
  onClearCart: () => void;
}

export default function Navbar({
  activeTab,
  onNavigate,
  cart,
  onUpdateQuantity,
  onRemoveFromCart,
  onClearCart
}: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isOrderPlaced, setIsOrderPlaced] = useState(false);

  const cartTotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  const totalItemCount = cart.reduce((count, item) => count + item.quantity, 0);

  const handleCheckout = () => {
    setIsOrderPlaced(true);
    setTimeout(() => {
      onClearCart();
      setIsOrderPlaced(false);
      setIsCartOpen(false);
    }, 2500);
  };

  const navLinks: { id: ActiveTab; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'products', label: 'Products' },
    { id: 'contact', label: 'Developer' }
  ];

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <div 
            onClick={() => onNavigate('home')} 
            className="flex cursor-pointer items-center space-x-2"
            id="nav-logo"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-sm font-bold text-sm">
              KS
            </div>
            <div className="flex flex-col">
              <span className="font-sans text-md font-bold tracking-tight text-slate-900 uppercase">KS.Catalog</span>
              <span className="font-mono text-[9px] font-semibold tracking-wider text-indigo-600 uppercase">
                {PROFILE.name.split(' ')[0]}'s Workspace
              </span>
            </div>
          </div>

          {/* Desktop Links */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => {
              const isActive = (activeTab === link.id) || (link.id === 'products' && activeTab === 'product-details');
              return (
                <button
                  key={link.id}
                  id={`nav-link-${link.id}`}
                  onClick={() => onNavigate(link.id)}
                  className={`relative py-5 font-sans text-sm font-medium transition-colors cursor-pointer ${
                    isActive ? 'text-indigo-600' : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeTabUnderline"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Cart & Mobile menu triggers */}
          <div className="flex items-center space-x-4">
            {/* Cart Trigger Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              id="cart-trigger"
              className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100/80 text-slate-705 hover:bg-slate-200/80 transition-colors cursor-pointer"
            >
              <ShoppingBag className="h-4.5 w-4.5" />
              {totalItemCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  key={totalItemCount}
                  className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-indigo-600 font-sans text-[10px] font-bold text-white shadow-sm ring-2 ring-white"
                >
                  {totalItemCount}
                </motion.span>
              )}
            </button>

            {/* Mobile Actions Menu Trigger */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100/80 text-slate-705 hover:bg-slate-200/80 transition-colors cursor-pointer"
              id="mobile-menu-trigger"
            >
              {isMobileMenuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu panel */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden overflow-hidden border-t border-slate-200 bg-white"
            >
              <div className="space-y-1 px-4 py-3 pb-4">
                {navLinks.map((link) => {
                  const isActive = (activeTab === link.id) || (link.id === 'products' && activeTab === 'product-details');
                  return (
                    <button
                      key={link.id}
                      onClick={() => {
                        onNavigate(link.id);
                        setIsMobileMenuOpen(false);
                      }}
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 font-sans text-base font-medium transition-colors ${
                        isActive ? 'bg-indigo-50 text-indigo-600' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
                      }`}
                    >
                      <span>{link.label}</span>
                      <ChevronRight className="h-4 w-4 text-indigo-400" />
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Shopping Cart Side Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            {/* Dark Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
              id="cart-overlay"
            />

            {/* Slide-out Drawer Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed bottom-0 right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
              id="cart-drawer"
            >
              {/* Drawer Header */}
              <div className="flex h-16 items-center justify-between border-b border-slate-200 px-6">
                <div className="flex items-center space-x-2">
                  <ShoppingBag className="h-5 w-5 text-indigo-600" />
                  <h2 className="font-sans text-lg font-bold text-slate-900">Shopping Cart</h2>
                  <span className="rounded-full bg-slate-150 px-2 py-0.5 text-xs font-semibold text-slate-700">
                    {totalItemCount}
                  </span>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-50 hover:text-slate-600 transition-colors cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Drawer Content */}
              <div className="flex-1 overflow-y-auto p-6">
                {isOrderPlaced ? (
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="flex h-full flex-col items-center justify-center text-center"
                    id="cart-success-message"
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-indigo-50 text-indigo-600 mb-4 animate-bounce">
                      <ShoppingBag className="h-8 w-8" />
                    </div>
                    <h3 className="font-sans text-xl font-bold text-slate-900">Order Placed Successfully!</h3>
                    <p className="mt-2 text-sm text-slate-500 max-w-xs">
                      Thank you for reviewing, {PROFILE.name}! Since this is a capstone demo portfolio project, your simulated payment was processed securely.
                    </p>
                  </motion.div>
                ) : cart.length === 0 ? (
                  <div className="flex h-full flex-col items-center justify-center text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 text-slate-400 mb-4 animate-pulse">
                      <ShoppingBag className="h-8 w-8" />
                    </div>
                    <h3 className="font-sans text-base font-bold text-slate-900">Your cart is empty</h3>
                    <p className="mt-1 text-sm text-slate-500 max-w-xs block leading-relaxed">
                      Browse our high-performance workspace catalog and add premium electronics or wearables to begin!
                    </p>
                    <button
                      onClick={() => {
                        setIsCartOpen(false);
                        onNavigate('products');
                      }}
                      className="mt-6 rounded-xl bg-indigo-600 px-5 py-2.5 font-sans text-xs font-semibold text-white hover:bg-indigo-700 transition-colors shadow-sm cursor-pointer"
                    >
                      Shop Products
                    </button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {cart.map((item) => (
                      <motion.div
                        layout
                        key={item.product.id}
                        className="flex items-start space-x-4 border-b border-slate-100 pb-6"
                      >
                        <img
                          src={item.product.image}
                          alt={item.product.title}
                          referrerPolicy="no-referrer"
                          className="h-16 w-16 rounded-xl object-cover bg-slate-50"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="truncate font-sans text-sm font-semibold text-slate-900">
                            {item.product.title}
                          </h4>
                          <span className="font-mono text-xs text-indigo-600 font-medium bg-indigo-50 px-1.5 py-0.5 rounded-md inline-block mt-1">
                            {item.product.category}
                          </span>
                          <div className="mt-2.5 flex items-center justify-between">
                            <div className="flex items-center border border-slate-200 rounded-lg bg-slate-50 p-0.5">
                              <button
                                onClick={() => onUpdateQuantity(item.product.id, -1)}
                                className="flex h-6 w-6 items-center justify-center rounded text-slate-500 hover:bg-white hover:text-slate-950 transition-colors cursor-pointer"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="w-8 text-center font-mono text-xs font-semibold text-slate-800">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => onUpdateQuantity(item.product.id, 1)}
                                className="flex h-6 w-6 items-center justify-center rounded text-slate-500 hover:bg-white hover:text-slate-950 transition-colors cursor-pointer"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                            <span className="font-mono text-sm font-bold text-slate-900">
                              ${item.product.price * item.quantity}
                            </span>
                          </div>
                        </div>
                        <button
                          onClick={() => onRemoveFromCart(item.product.id)}
                          className="text-slate-400 hover:text-red-650 transition-colors p-1 cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>

              {/* Drawer Footer */}
              {cart.length > 0 && !isOrderPlaced && (
                <div className="border-t border-slate-200 bg-slate-50 p-6 space-y-4">
                  <div className="flex items-center justify-between font-sans text-sm text-slate-500">
                    <span>Shipping</span>
                    <span className="font-semibold text-emerald-600 uppercase tracking-wider text-xs font-mono">
                      FREE DELIVERY
                    </span>
                  </div>
                  <div className="flex items-center justify-between font-sans text-base">
                    <span className="font-bold text-slate-900">Estimated Total</span>
                    <span className="font-mono text-xl font-extrabold text-slate-950">${cartTotal}</span>
                  </div>
                  <button
                    onClick={handleCheckout}
                    className="w-full rounded-xl bg-indigo-650 py-3.5 font-sans text-sm font-bold text-white shadow-md hover:bg-indigo-700 transition-colors flex items-center justify-center space-x-2 cursor-pointer bg-indigo-600"
                  >
                    <span>Proceed to Checkout</span>
                  </button>
                  <p className="text-center font-sans text-[10px] text-slate-400">
                    Demo Mode secure transaction. Built as Kashish Singh's capstone preview.
                  </p>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
