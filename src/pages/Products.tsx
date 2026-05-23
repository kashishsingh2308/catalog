import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SlidersHorizontal, Search, X, Star } from 'lucide-react';
import { Product, FilterState } from '../types';
import { PRODUCTS, CATEGORIES } from '../data';
import ProductCard from '../components/ProductCard';

interface ProductsProps {
  onNavigate: (tab: 'home' | 'products' | 'product-details' | 'contact', params?: { id?: string }) => void;
  onAddToCart: (product: Product) => void;
  categoryFilter: string;
  onSetCategoryFilter: (category: string) => void;
}

export default function Products({
  onNavigate,
  onAddToCart,
  categoryFilter,
  onSetCategoryFilter
}: ProductsProps) {
  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [priceMax, setPriceMax] = useState(800);
  const [sortBy, setSortBy] = useState<FilterState['sortBy']>('featured');

  // Dynamically compute absolute max price in our database
  const absoluteMaxPrice = useMemo(() => {
    return Math.max(...PRODUCTS.map((p) => p.price), 1000);
  }, []);

  // Compute filtered & sorted products
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            product.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = categoryFilter === 'All' || product.category === categoryFilter;
      const matchesPrice = product.price <= priceMax;
      
      return matchesSearch && matchesCategory && matchesPrice;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      // Default / Featured
      return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
    });
  }, [searchQuery, categoryFilter, priceMax, sortBy]);

  const handleResetFilters = () => {
    setSearchQuery('');
    onSetCategoryFilter('All');
    setPriceMax(absoluteMaxPrice);
    setSortBy('featured');
  };

  return (
    <div className="space-y-8 py-6 pb-20">
      {/* Title Header */}
      <div className="flex flex-col gap-2 border-b border-slate-200 pb-5 md:flex-row md:items-center md:justify-between md:pb-6">
        <div>
          <h1 className="font-sans text-2xl font-bold uppercase tracking-tight text-slate-900">
            Explorer Catalog
          </h1>
          <p className="font-sans text-xs text-slate-500">
            High performance peripheral modules and intelligent wearables.
          </p>
        </div>
        
        <div className="flex items-center space-x-3 mt-4 md:mt-0">
          {/* Collapse toggle filters trigger */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`inline-flex h-10 items-center space-x-2 rounded-xl border px-4 font-sans text-xs font-semibold shadow-sm transition-all cursor-pointer ${
              showFilters 
                ? 'bg-indigo-650 text-white border-indigo-650 bg-indigo-600' 
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <SlidersHorizontal className="h-4 w-4" />
            <span>Filter Parameters</span>
            {(categoryFilter !== 'All' || searchQuery !== '' || priceMax < absoluteMaxPrice) && (
              <span className="flex h-2 w-2 rounded-full bg-indigo-500 animate-pulse" />
            )}
          </button>

          {/* Sort Controller Dropdown */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as FilterState['sortBy'])}
            className="h-10 rounded-xl border border-slate-200 bg-white px-3 font-sans text-xs font-semibold text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-1 focus:ring-slate-300"
          >
            <option value="featured">Featured Picks</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated Status</option>
          </select>
        </div>
      </div>

      {/* Expandable/Collapsible Filtering System Panel */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 md:p-6 mb-4 grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Category selector row */}
              <div className="space-y-3">
                <label className="font-sans text-xs font-bold uppercase text-slate-900 tracking-wider">
                  Select Category
                </label>
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => onSetCategoryFilter(cat)}
                      className={`h-8 rounded-lg px-3 text-xs font-semibold transition-all cursor-pointer ${
                        categoryFilter === cat
                          ? 'bg-indigo-600 text-white shadow-sm'
                          : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Cap Threshold Slider */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="font-sans text-xs font-bold uppercase text-slate-900 tracking-wider">
                    Max Pricing Limit
                  </label>
                  <span className="font-mono text-xs font-bold text-indigo-600">${priceMax}</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max={absoluteMaxPrice}
                  step="10"
                  value={priceMax}
                  onChange={(e) => setPriceMax(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                />
                <div className="flex justify-between font-mono text-[10px] text-slate-400">
                  <span>Min: $50</span>
                  <span>Max: ${absoluteMaxPrice}</span>
                </div>
              </div>

              {/* Form Actions & Quick Reset */}
              <div className="flex flex-col justify-end space-y-2 md:pl-6 md:border-l border-slate-200">
                <p className="font-sans text-[11px] text-slate-400">
                  Refine the selection using categories and pricing rules.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="w-full h-9 rounded-xl border border-dashed border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-600 transition-colors cursor-pointer"
                >
                  Clear All Filters
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Grid Layout System */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Left Search Filter Module Column - Desktop Persistent */}
        <aside className="hidden lg:block space-y-6">
          {/* Quick Search Panel */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3 shadow-sm">
            <label className="font-sans text-xs font-bold uppercase tracking-wider text-slate-900">
              Interactive Search
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Type item name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-10 rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-8 text-xs font-medium placeholder-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2 top-2 rounded-full p-0.5 hover:bg-slate-100 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  <X className="h-3 w-3" />
                </button>
              )}
            </div>
          </div>

          {/* Category Selector static Card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3 shadow-sm">
            <label className="font-sans text-xs font-bold uppercase tracking-wider text-slate-900">
              Workspace Categories
            </label>
            <div className="space-y-1">
              {CATEGORIES.map((cat) => {
                const count = cat === 'All' 
                  ? PRODUCTS.length 
                  : PRODUCTS.filter((p) => p.category === cat).length;
                return (
                  <button
                    key={cat}
                    onClick={() => onSetCategoryFilter(cat)}
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${
                      categoryFilter === cat
                        ? 'bg-indigo-50 text-indigo-700'
                        : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    <span>{cat}</span>
                    <span className="font-mono text-[10px] text-slate-400">({count})</span>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Right Products list catalog Column */}
        <main className="lg:col-span-3 space-y-6">
          {/* Mobile search input field - only shown if screens are small */}
          <div className="relative lg:hidden">
            <Search className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search products by title, spec..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-11 rounded-xl border border-slate-200 bg-white pl-10 pr-9 text-sm font-medium placeholder-slate-400 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-3.5 rounded-full p-0.5 hover:bg-slate-100 text-slate-400 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Filter Status Badge overview */}
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>
              Showing <strong className="text-slate-900">{filteredProducts.length}</strong> of{' '}
              <strong className="text-slate-900">{PRODUCTS.length}</strong> Products
            </span>
            {(categoryFilter !== 'All' || searchQuery !== '') && (
              <span className="font-medium text-indigo-650 bg-indigo-50 px-2 py-0.5 rounded-md">
                Filtered selection active
              </span>
            )}
          </div>

          {/* Real Grid container or Empty fallbacks */}
          {filteredProducts.length === 0 ? (
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-250 bg-white p-12 text-center"
              id="catalog-empty-state"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-50 text-slate-400 mb-4 animate-bounce">
                <SlidersHorizontal className="h-5 w-5 text-indigo-550" />
              </div>
              <h3 className="font-sans text-base font-bold text-slate-900">No products match your criteria</h3>
              <p className="mt-1 font-sans text-xs text-slate-500 max-w-sm leading-relaxed">
                We couldn't find matches for you. Try widening your price ranges or choosing a different tag.
              </p>
              <button
                onClick={handleResetFilters}
                className="mt-6 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-indigo-700 transition-colors cursor-pointer"
              >
                Reset Search Filters
              </button>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" id="products-catalog-grid">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onNavigate={onNavigate}
                  onAddToCart={onAddToCart}
                />
              ))}
            </div>
          )}
        </main>

      </div>
    </div>
  );
}
