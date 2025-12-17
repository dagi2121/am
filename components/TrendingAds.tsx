import React from 'react';
import { Product } from '../types';
import { 
  MapPin, 
  Grid, 
  List, 
  ChevronRight, 
  Car, 
  Home, 
  Smartphone, 
  Laptop, 
  Armchair, 
  Shirt, 
  Sparkles, 
  Wrench, 
  Hammer, 
  Briefcase, 
  Dumbbell 
} from 'lucide-react';

interface TrendingAdsProps {
  products: Product[];
  onSelect: (product: Product) => void;
  onCategorySelect: (category: string) => void;
}

const SIDEBAR_CATEGORIES = [
  { name: 'Vehicles', icon: Car, count: '20,089' },
  { name: 'Property', icon: Home, count: '20,262' },
  { name: 'Mobile Phones & Tablets', icon: Smartphone, count: '36,472' },
  { name: 'Electronics', icon: Laptop, count: '379,738' },
  { name: 'Home, Furniture & Appliances', icon: Armchair, count: '60,337' },
  { name: 'Fashion', icon: Shirt, count: '40,841' },
  { name: 'Beauty & Personal Care', icon: Sparkles, count: '36,492' },
  { name: 'Services', icon: Wrench, count: '2,483' },
  { name: 'Repair & Construction', icon: Hammer, count: '12,868' },
  { name: 'Commercial Equipment', icon: Briefcase, count: '70,675' },
  { name: 'Leisure & Activities', icon: Dumbbell, count: '12,272' },
];

const TrendingAds: React.FC<TrendingAdsProps> = ({ products, onSelect, onCategorySelect }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-in fade-in slide-in-from-bottom-8 duration-700 bg-slate-50">
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar Categories */}
        <div className="w-full lg:w-72 flex-shrink-0">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden sticky top-24">
            {SIDEBAR_CATEGORIES.map((cat, index) => (
              <button 
                key={cat.name} 
                onClick={() => onCategorySelect(cat.name)}
                className={`w-full flex items-center justify-between p-4 hover:bg-slate-50 transition-colors group ${
                  index !== SIDEBAR_CATEGORIES.length - 1 ? 'border-b border-slate-100' : ''
                }`}
              >
                <div className="flex items-center gap-4">
                   <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500 group-hover:bg-green-50 group-hover:text-green-600 transition-colors">
                      <cat.icon className="w-5 h-5" />
                   </div>
                   <div className="text-left">
                      <div className="text-sm font-bold text-slate-700 group-hover:text-green-700">{cat.name}</div>
                      <div className="text-xs text-slate-400">{cat.count} ads</div>
                   </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-green-500" />
              </button>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-xl font-bold text-slate-900">Trending ads</h2>
                    <p className="text-sm text-slate-500">Curated listings for you</p>
                </div>
                <div className="flex gap-2">
                    <button className="p-2 text-green-600 bg-green-50 rounded-lg hover:bg-green-100 transition-colors shadow-sm"><Grid className="w-5 h-5" /></button>
                    <button className="p-2 text-slate-400 bg-white border border-slate-200 hover:bg-slate-50 hover:text-slate-600 rounded-lg transition-colors"><List className="w-5 h-5" /></button>
                </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {products.map((product) => (
                <div 
                    key={product.id} 
                    className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer flex flex-col group"
                    onClick={() => onSelect(product)}
                >
                    {/* Image Section */}
                    <div className="aspect-[4/5] bg-slate-100 relative overflow-hidden">
                    <img 
                        src={product.image} 
                        alt={product.name} 
                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" 
                    />
                    <div className="absolute bottom-2 left-2 text-white/90 text-[10px] uppercase font-bold tracking-widest bg-black/40 px-2 py-0.5 rounded backdrop-blur-sm">
                        POSTED ON AM
                    </div>
                    </div>
                    
                    {/* Content Section */}
                    <div className="p-4 flex flex-col flex-1">
                    <div className="text-[#00C853] font-bold text-lg mb-1">
                        ETB {product.price.toLocaleString()}
                    </div>
                    
                    <h3 className="text-slate-900 font-medium text-sm leading-snug mb-2 line-clamp-2 h-[2.6em] group-hover:text-green-700 transition-colors">
                        {product.name}
                    </h3>
                    
                    <p className="text-slate-500 text-xs mb-3 line-clamp-2 leading-relaxed flex-1">
                        {product.description}
                    </p>
                    
                    <div className="mt-auto space-y-3 pt-2 border-t border-slate-50">
                        <div className="flex items-center text-slate-400 text-xs">
                            <MapPin className="w-3.5 h-3.5 mr-1.5 text-slate-300" />
                            {product.location || 'Addis Ababa'}
                        </div>
                        
                        {product.condition && (
                        <div className="inline-block px-2.5 py-1 rounded bg-[#F3F4F6] text-[#4B5563] text-xs font-semibold border border-slate-100">
                            {product.condition}
                        </div>
                        )}
                    </div>
                    </div>
                </div>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
};

export default TrendingAds;