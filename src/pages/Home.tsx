import { motion } from 'motion/react';
import { ArrowUpRight, Zap, Shield, Sparkles, LayoutGrid } from 'lucide-react';
import { Product } from '../types';
import { PRODUCTS, PROFILE } from '../data';
import ProductCard from '../components/ProductCard';

interface HomeProps {
  onNavigate: (tab: 'home' | 'products' | 'product-details' | 'contact', params?: { id?: string }) => void;
  onAddToCart: (product: Product) => void;
  onSetCategoryFilter: (category: string) => void;
}

export default function Home({ onNavigate, onAddToCart, onSetCategoryFilter }: HomeProps) {
  const featuredProducts = PRODUCTS.filter((p) => p.isFeatured);

  const categories = [
    { name: 'Workspace', icon: LayoutGrid, count: PRODUCTS.filter((p) => p.category === 'Workspace').length, image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=400&q=80', description: 'Monitors, mechanical keyboards, desk setups.' },
    { name: 'Wearables', icon: Sparkles, count: PRODUCTS.filter((p) => p.category === 'Wearables').length, image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=400&q=80', description: 'Smart rings and life integration tools.' },
    { name: 'Electronics', icon: Zap, count: PRODUCTS.filter((p) => p.category === 'Electronics').length, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80', description: 'ANC headphones, multi-chargers, smart speakers.' }
  ];

  const handleCategorySelection = (catName: string) => {
    onSetCategoryFilter(catName);
    onNavigate('products');
  };

  return (
    <div className="space-y-16 py-6 pb-20">
      {/* Premium Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-slate-950 text-white p-8 md:p-12 lg:p-16 shadow-xl" id="home-hero">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,var(--color-indigo-900),transparent_50%)] opacity-35 pointer-events-none" />
        
        {/* Core Contents */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center space-x-2 rounded-full border border-slate-800 bg-slate-900/50 px-3 py-1 text-xs text-indigo-400">
              <Sparkles className="h-3.5 w-3.5 fill-indigo-500/10 text-indigo-400" />
              <span className="font-mono tracking-wider">AIML Capstone Project Showcase</span>
            </div>
            
            <h1 className="font-sans text-4xl font-extrabold tracking-tight md:text-5xl lg:text-6xl text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-slate-400 leading-tight">
              Designed for Flow, Built for Purpose.
            </h1>
            
            <p className="font-sans text-base text-slate-300 leading-relaxed max-w-lg">
              Welcome to the digital storefront concept developed by **{PROFILE.name}**. Explore premium workspace hardware and wearables featuring clean, optimized layouts and snappy navigation.
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                onClick={() => onNavigate('products')}
                className="inline-flex h-12 items-center justify-center space-x-2 rounded-xl bg-indigo-600 px-6 font-sans text-sm font-bold text-white transition-all hover:bg-indigo-700 hover:scale-[1.02] shadow-md shadow-indigo-600/10 cursor-pointer"
                id="hero-shop-now"
              >
                <span>Browse Products</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
              
              <button
                onClick={() => onNavigate('contact')}
                className="inline-flex h-12 items-center justify-center rounded-xl border border-slate-800 bg-transparent px-6 font-sans text-sm font-semibold text-slate-300 transition-all hover:bg-slate-900 hover:border-slate-700 cursor-pointer"
              >
                <span>About Developer</span>
              </button>
            </div>
          </div>

          {/* Visual Showcase - Floating isometric composite product image */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative h-[280px] w-full max-w-[360px] md:h-[320px] rounded-2xl overflow-hidden shadow-2xl border border-slate-900 bg-slate-900">
              <img
                src="https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=800&q=80"
                alt="Product Composite Showcase"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover brightness-90 animate-fade-in"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent p-6 flex flex-col justify-end">
                <span className="font-mono text-[10px] uppercase text-indigo-400 tracking-wider">Workspace Feature</span>
                <span className="font-sans text-sm font-bold leading-tight">VividArc 34 curved display screen setup</span>
              </div>
            </div>
            
            {/* Overlay statistics panel */}
            <div className="absolute -bottom-4 -left-4 rounded-xl border border-slate-800 bg-slate-950 p-4 shadow-xl hidden sm:block">
              <div className="text-2xl font-black font-sans text-white">4.9/5</div>
              <div className="font-sans text-[10px] text-slate-400 tracking-wide">Developer Review Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Advantages section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex items-start space-x-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <Zap className="h-5 w-5" />
          </div>
          <div>
            <h4 className="font-sans text-sm font-bold text-slate-900">Dynamic Performance</h4>
            <p className="mt-1.5 font-sans text-xs text-slate-500 leading-relaxed">
              Implemented reactive layouts rendering state immediately on-click. Built without chunky structural overheads.
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex items-start space-x-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
            <LayoutGrid className="h-5 w-5" />
          </div>
          <div>
            <h4 className="font-sans text-sm font-bold text-slate-900">Modular Composition</h4>
            <p className="mt-1.5 font-sans text-xs text-slate-500 leading-relaxed">
              Separate view controllers, clean interfaces, fully reusable component parameters avoiding hardcoded spaghetti links.
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex items-start space-x-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <Shield className="h-5 w-5" />
          </div>
          <div>
            <h4 className="font-sans text-sm font-bold text-slate-900">Client-Side Routing</h4>
            <p className="mt-1.5 font-sans text-xs text-slate-500 leading-relaxed">
              Instant site movement mimicking real complex frameworks. Smooth scrolling and active hash recognition checks.
            </p>
          </div>
        </div>
      </section>

      {/* Explore Categories Rectangles */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-sans text-xl font-bold text-slate-900 uppercase tracking-tight">
              Curated Workspace Categories
            </h2>
            <p className="font-sans text-xs text-slate-400 mt-0.5">
              Select a specialized group to inspect specific performance gear.
            </p>
          </div>
          <button
            onClick={() => handleCategorySelection('All')}
            className="mt-2 sm:mt-0 font-sans text-xs font-semibold text-indigo-650 hover:text-indigo-800 hover:underline flex items-center space-x-1 cursor-pointer bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-xs"
          >
            <span>View All ({PRODUCTS.length})</span>
            <ArrowUpRight className="h-3 w-3" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {categories.map((cat) => {
            const IconComponent = cat.icon;
            return (
              <div
                key={cat.name}
                onClick={() => handleCategorySelection(cat.name)}
                className="group relative h-48 cursor-pointer overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:shadow-md"
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105 brightness-50"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent p-5 flex flex-col justify-end text-white">
                  <div className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 backdrop-blur-md text-white mb-2">
                    <IconComponent className="h-4.5 w-4.5" />
                  </div>
                  <h3 className="font-sans text-base font-bold text-white">{cat.name}</h3>
                  <p className="font-sans text-[11px] text-slate-300 line-clamp-1 mt-0.5">
                    {cat.description}
                  </p>
                  <span className="font-mono text-[9px] text-indigo-300 font-bold uppercase mt-2 tracking-wide">
                    {cat.count} High-Tech Items
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Featured Collection Row Grid */}
      <section className="space-y-6">
        <div>
          <h2 className="font-sans text-xl font-bold text-slate-900 uppercase tracking-tight">
            Featured Collections
          </h2>
          <p className="font-sans text-xs text-slate-400 mt-0.5">
            Highly recommended premium accessories reviewed and highlighted for direct inspect.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onNavigate={onNavigate}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </section>

      {/* Developer Banner Card */}
      <section className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/50 p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-1 text-center md:text-left">
          <h3 className="font-sans text-base font-bold text-slate-900">
            Looking for an AIML developer intern?
          </h3>
          <p className="font-sans text-xs text-slate-500 max-w-xl">
            This workspace catalog provides a glimpse into modular, clean-code practices. Inspect the complete code or get in touch below for collaborations.
          </p>
        </div>
        <button
          onClick={() => onNavigate('contact')}
          className="shrink-0 inline-flex h-10 items-center justify-center rounded-xl bg-indigo-650 px-5 font-sans text-xs font-bold text-white hover:bg-indigo-700 transition-colors cursor-pointer bg-indigo-600"
        >
          View Kashish's Bio
        </button>
      </section>
    </div>
  );
}
