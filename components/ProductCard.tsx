import React from 'react';
import { Product } from '../types';
import { Star, Scale, MapPin } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
  onToggleCompare: (product: Product) => void;
  isInComparison: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({ 
  product, 
  onSelect, 
  onToggleCompare,
  isInComparison 
}) => {
  const isSoldOut = product.stock !== undefined && product.stock === 0;

  const handleCompareClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleCompare(product);
  };

  // Use provided location or default to Addis Ababa
  const displayLocation = product.location || 'Addis Ababa';

  return (
    <div 
      className={`group bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col h-full cursor-pointer ${isSoldOut ? 'opacity-90' : ''}`} 
      onClick={() => onSelect(product)}
    >
      <div className="relative aspect-square overflow-hidden bg-slate-100">
        <img 
          src={product.image} 
          alt={product.name} 
          className={`w-full h-full object-cover transform transition-transform duration-700 ease-in-out ${isSoldOut ? 'grayscale scale-100' : 'group-hover:scale-105'}`}
        />
        
        {/* Sold Out Overlay */}
        {isSoldOut && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center z-20 backdrop-blur-[2px]">
            <div className="bg-red-600 text-white px-6 py-2 font-bold text-sm uppercase tracking-[0.2em] transform -rotate-12 border-2 border-white shadow-2xl animate-in zoom-in duration-300">
              Sold Out
            </div>
          </div>
        )}

        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur text-slate-900 px-3 py-1.5 rounded-xl text-sm font-bold shadow-sm z-30 border border-slate-100">
          ETB {product.price.toLocaleString()}
        </div>
        
        {/* Condition Badge (if available) */}
        {product.condition && (
            <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur text-white px-2 py-1 rounded-lg text-[10px] uppercase font-bold tracking-wide z-30">
                {product.condition}
            </div>
        )}
        
        {/* Compare Button */}
        <button
          onClick={handleCompareClick}
          className={`absolute top-3 left-3 p-2 rounded-full shadow-lg transition-all z-30 ${
            isInComparison
              ? 'bg-orange-600 text-white opacity-100 scale-100'
              : 'bg-white text-slate-500 hover:text-orange-600 hover:bg-orange-50 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0'
          }`}
          title={isInComparison ? "Remove from Compare" : "Add to Compare"}
        >
          <Scale className="w-4 h-4" />
        </button>
      </div>
      
      <div className="p-4 flex-1 flex flex-col relative">
        <div className="flex justify-between items-start mb-1">
             <div className="text-xs text-orange-600 font-bold uppercase tracking-wide">{product.category}</div>
             {product.isPromoted && <span className="text-[10px] font-bold bg-yellow-100 text-yellow-700 px-1.5 py-0.5 rounded">PROMOTED</span>}
        </div>
        
        <h3 className={`text-slate-900 font-bold text-base mb-2 leading-snug line-clamp-2 transition-colors ${!isSoldOut && 'group-hover:text-orange-600'}`}>
          {product.name}
        </h3>
        
        <div className="mt-auto space-y-3">
             <div className="flex items-center justify-between">
                <div className="flex items-center">
                    <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                    <span className="text-xs text-slate-600 ml-1 font-bold">{product.rating}</span>
                    <span className="text-xs text-slate-400 ml-1">({product.reviews})</span>
                </div>
                <div className="flex items-center text-xs text-slate-400">
                    <MapPin className="w-3 h-3 mr-1" />
                    <span className="truncate max-w-[80px]">{displayLocation.split(',')[0]}</span>
                </div>
             </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;