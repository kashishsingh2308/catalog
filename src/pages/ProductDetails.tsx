import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Star, ArrowLeft, ShieldCheck, Truck, RefreshCw, ShoppingBag, Plus, Minus, Check } from 'lucide-react';
import { Product } from '../types';
import { PRODUCTS } from '../data';
import ProductCard from '../components/ProductCard';

interface ProductDetailsProps {
  productId: string;
  onNavigate: (tab: 'home' | 'products' | 'product-details' | 'contact', params?: { id?: string }) => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export default function ProductDetails({ productId, onNavigate, onAddToCart }: ProductDetailsProps) {
  const product = PRODUCTS.find((p) => p.id === productId);

  // Default fallback image setup
  const [activeImage, setActiveImage] = useState(product?.image || '');
  const [quantity, setQuantity] = useState(1);
  const [isAddedFeedback, setIsAddedFeedback] = useState(false);

  // Reset states when product changes
  useEffect(() => {
    if (product) {
      setActiveImage(product.image);
      setQuantity(1);
      setIsAddedFeedback(false);
      window.scrollTo(0, 0);
    }
  }, [product, productId]);

  if (!product) {
    return (
      <div className="py-20 text-center">
        <h2 className="font-sans text-xl font-bold text-slate-900">Product Not Found</h2>
        <p className="mt-2 text-sm text-slate-500">The requested workspace item could not be retrieved.</p>
        <button
          onClick={() => onNavigate('products')}
          className="mt-6 rounded-xl bg-indigo-600 px-5 py-2.5 font-sans text-xs font-semibold text-white hover:bg-indigo-700 transition-colors cursor-pointer"
        >
          Go Back to Catalog
        </button>
      </div>
    );
  }

  // Related products selection metrics
  const relatedProducts = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3);

  const handleUpdateQty = (delta: number) => {
    setQuantity((prev) => Math.max(1, prev + delta));
  };

  const handleAddClick = () => {
    onAddToCart(product, quantity);
    setIsAddedFeedback(true);
    setTimeout(() => {
      setIsAddedFeedback(false);
    }, 2000);
  };

  return (
    <div className="space-y-12 py-6 pb-20">
      {/* Return Action & Breadcrumbs Row */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-200 pb-5">
        <button
          onClick={() => onNavigate('products')}
          className="inline-flex items-center space-x-2 text-xs font-semibold text-slate-500 hover:text-slate-950 transition-colors cursor-pointer"
          id="product-back-btn"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Catalog</span>
        </button>

        <nav className="font-sans text-xs text-slate-400 flex items-center space-x-1.5">
          <span className="cursor-pointer hover:underline" onClick={() => onNavigate('home')}>Home</span>
          <span>/</span>
          <span className="cursor-pointer hover:underline" onClick={() => onNavigate('products')}>Products</span>
          <span>/</span>
          <span className="cursor-pointer hover:underline text-indigo-650 font-medium">{product.category}</span>
          <span>/</span>
          <span className="text-slate-600 truncate max-w-[200px]">{product.title}</span>
        </nav>
      </div>

      {/* Primary Detail Split Layout Schema */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Column - Beautiful Multi Image Gallery Switcher */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
            <motion.img
              key={activeImage}
              initial={{ opacity: 0.8 }}
              animate={{ opacity: 1 }}
              src={activeImage}
              alt={product.title}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center"
            />
          </div>

          {/* Thumbnails list row */}
          {product.images && product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(img)}
                  className={`relative aspect-[4/3] w-24 overflow-hidden rounded-xl border bg-slate-50 shadow-sm transition-all focus:outline-none cursor-pointer ${
                    activeImage === img 
                      ? 'border-indigo-600 ring-2 ring-indigo-100' 
                      : 'border-slate-200 hover:border-slate-400'
                  }`}
                >
                  <img
                    src={img}
                    alt={`View Thumbnail ${idx + 1}`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column - Product Detailed Parameters */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-3">
            <span className="inline-flex rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700">
              {product.category}
            </span>

            <h1 className="font-sans text-2xl font-extrabold text-slate-950 tracking-tight leading-snug">
              {product.title}
            </h1>

            {/* Ratings Summary */}
            <div className="flex items-center space-x-2">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < Math.floor(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-slate-200'
                    }`}
                  />
                ))}
              </div>
              <span className="font-mono text-xs font-bold text-slate-700">{product.rating}</span>
              <span className="text-xs text-slate-400">({product.reviewCount} customer reviews)</span>
            </div>
          </div>

          {/* Pricing Highlight block */}
          <div className="bg-slate-50/50 rounded-2xl border border-slate-200 p-5 flex items-baseline space-x-3">
            <span className="font-mono text-2xl font-black text-slate-950">${product.price}</span>
            {product.originalPrice && (
              <>
                <span className="font-mono text-base text-slate-400 line-through">
                  ${product.originalPrice}
                </span>
                <span className="font-sans text-xs font-bold text-emerald-600 bg-emerald-50 rounded-lg px-2 py-0.5">
                  Save ${product.originalPrice - product.price}
                </span>
              </>
            )}
          </div>

          {/* Product Description Paragraph */}
          <p className="font-sans text-sm text-slate-600 leading-relaxed">
            {product.description}
          </p>

          {/* Key Bullet Highlights */}
          {product.features && product.features.length > 0 && (
            <div className="space-y-2.5">
              <h3 className="font-sans text-xs font-bold uppercase tracking-wider text-slate-900">
                Key Product Highlights
              </h3>
              <ul className="space-y-2">
                {product.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start text-xs text-slate-600 leading-relaxed">
                    <span className="mr-2 mt-1 text-indigo-500 font-bold">•</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Action Row - Counter & Add to Cart */}
          <div className="pt-4 flex flex-col sm:flex-row sm:items-center gap-4 border-t border-slate-250">
            {/* Quantity selection widget */}
            <div className="flex items-center border border-slate-200 rounded-xl bg-slate-50 p-1 self-start sm:self-auto">
              <button
                onClick={() => handleUpdateQty(-1)}
                className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-white hover:text-slate-950 transition-colors cursor-pointer"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-12 text-center font-mono text-sm font-bold text-slate-850">
                {quantity}
              </span>
              <button
                onClick={() => handleUpdateQty(1)}
                className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-white hover:text-slate-950 transition-colors cursor-pointer"
                id="quantity-plus-btn"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            {/* Click Cart trigger */}
            <button
              onClick={handleAddClick}
              className={`flex-1 h-12 rounded-xl py-3.5 font-sans text-sm font-bold shadow-md transition-all flex items-center justify-center space-x-2 cursor-pointer ${
                isAddedFeedback 
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white' 
                  : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-600/10'
              }`}
              id="product-details-add-cart"
            >
              {isAddedFeedback ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>Added successfully!</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="h-4 w-4" />
                  <span>Add {quantity} to Cart</span>
                </>
              )}
            </button>
          </div>

          {/* Standard Delivery Badges */}
          <div className="grid grid-cols-3 gap-3 pt-4 text-center">
            <div className="rounded-xl border border-slate-250 bg-slate-50/20 p-3">
              <Truck className="h-5 w-5 text-indigo-500 mx-auto" />
              <div className="font-sans text-[10px] text-slate-900 font-semibold mt-1.5">Free Shipping</div>
            </div>
            
            <div className="rounded-xl border border-slate-250 bg-slate-50/20 p-3">
              <ShieldCheck className="h-5 w-5 text-indigo-500 mx-auto" />
              <div className="font-sans text-[10px] text-slate-900 font-semibold mt-1.5">1-Year Warranty</div>
            </div>

            <div className="rounded-xl border border-slate-250 bg-slate-50/20 p-3">
              <RefreshCw className="h-5 w-5 text-indigo-500 mx-auto" />
              <div className="font-sans text-[10px] text-slate-900 font-semibold mt-1.5">30-Day returns</div>
            </div>
          </div>
        </div>

      </div>

      {/* Specifications Grid Table Matrix */}
      {product.specs && Object.keys(product.specs).length > 0 && (
        <section className="space-y-4 border-t border-slate-200 pt-10">
          <h2 className="font-sans text-sm font-bold uppercase tracking-wider text-slate-950">
            Technical Specifications Matrix
          </h2>
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
            <table className="w-full border-collapse font-sans text-xs text-left text-slate-600">
              <tbody>
                {Object.entries(product.specs).map(([key, value], idx) => (
                  <tr
                    key={idx}
                    className={`border-b border-slate-100 transition-colors hover:bg-slate-50 ${
                      idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/35'
                    }`}
                  >
                    <td className="w-1/3 p-4 font-semibold text-slate-900 bg-slate-50/40 border-r border-slate-100">
                      {key}
                    </td>
                    <td className="p-4 font-medium text-slate-700">
                      {value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Related items list slider row */}
      {relatedProducts.length > 0 && (
        <section className="space-y-6 border-t border-slate-200 pt-10">
          <div>
            <h2 className="font-sans text-lg font-bold text-slate-900 uppercase tracking-tight">
              Alternative Matches
            </h2>
            <p className="font-sans text-xs text-slate-400 mt-0.5">
              Review other high-performing devices related to {product.category}.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="related-products-row">
            {relatedProducts.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onNavigate={onNavigate}
                onAddToCart={(prod) => onAddToCart(prod, 1)}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
