import { motion } from 'motion/react';
import { Star, Eye, Plus } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  key?: string | number;
  product: Product;
  onNavigate: (tab: 'home' | 'products' | 'product-details' | 'contact', params?: { id?: string }) => void;
  onAddToCart: (product: Product) => void;
}

export default function ProductCard({ product, onNavigate, onAddToCart }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -6 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:shadow-md"
      id={`product-card-${product.id}`}
    >
      {/* Product Image & Hover Badges */}
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-50">
        <motion.img
          src={product.image}
          alt={product.title}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />

        {/* Status indicator badges */}
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {product.isNew && (
            <span className="inline-flex items-center rounded-lg bg-indigo-650 px-2.5 py-1 text-[10px] font-bold tracking-wider text-white uppercase shadow-sm bg-indigo-600">
              New Arrival
            </span>
          )}
          {product.isFeatured && (
            <span className="inline-flex items-center rounded-lg bg-amber-500 px-2.5 py-1 text-[10px] font-bold tracking-wider text-white uppercase shadow-sm">
              Featured Choice
            </span>
          )}
        </div>

        {/* Hover action mask */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <button
            onClick={() => onNavigate('product-details', { id: product.id })}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-950 shadow-lg hover:scale-110 transition-transform cursor-pointer"
            title="View Details"
          >
            <Eye className="h-5 w-5 text-indigo-600" />
          </button>
        </div>
      </div>

      {/* Product Information Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md">
            {product.category}
          </span>
          <div className="flex items-center space-x-1">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            <span className="font-mono text-xs font-bold text-slate-700">{product.rating}</span>
            <span className="font-sans text-[10px] text-slate-400">({product.reviewCount})</span>
          </div>
        </div>

        <h3
          onClick={() => onNavigate('product-details', { id: product.id })}
          className="mt-3 line-clamp-2 cursor-pointer font-sans text-sm font-bold text-slate-900 hover:text-indigo-600 transition-colors"
        >
          {product.title}
        </h3>

        {/* Footer Actions Row */}
        <div className="mt-auto pt-4 flex items-center justify-between border-t border-slate-100">
          <div className="flex flex-col">
            {product.originalPrice && (
              <span className="font-mono text-xs text-slate-400 line-through">
                ${product.originalPrice}
              </span>
            )}
            <span className="font-mono text-base font-extrabold text-slate-950">
              ${product.price}
            </span>
          </div>

          <button
            onClick={() => onAddToCart(product)}
            className="flex h-9 items-center space-x-1.5 rounded-xl bg-slate-100/80 hover:bg-indigo-600 border border-slate-200/60 px-3 py-1 text-xs font-bold text-slate-800 hover:text-white transition-all shadow-sm cursor-pointer"
            id={`quick-add-${product.id}`}
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}
