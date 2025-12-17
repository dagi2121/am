import React from 'react';
import { ArrowRight, Zap, Sparkles, Coffee } from 'lucide-react';

interface FeaturedCollectionProps {
  onCategorySelect: (category: string) => void;
}

const FeaturedCollection: React.FC<FeaturedCollectionProps> = ({ onCategorySelect }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-20 mb-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Card 1: Electronics */}
        <div 
          onClick={() => onCategorySelect('Electronics')}
          className="group relative h-64 bg-white rounded-3xl shadow-xl overflow-hidden cursor-pointer"
        >
          <img 
            src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=1000&auto=format&fit=crop" 
            alt="Electronics" 
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent" />
          <div className="absolute bottom-0 left-0 p-6">
            <div className="flex items-center gap-2 text-orange-400 mb-2">
              <Zap className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-wider">New Arrivals</span>
            </div>
            <h3 className="text-white text-xl font-bold mb-1">Smart Electronics</h3>
            <p className="text-slate-300 text-sm flex items-center gap-1 group-hover:text-white transition-colors">
              Shop Now <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </p>
          </div>
        </div>

        {/* Card 2: Fashion */}
        <div 
          onClick={() => onCategorySelect('Fashion')}
          className="group relative h-64 bg-white rounded-3xl shadow-xl overflow-hidden cursor-pointer"
        >
          <img 
            src="https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?q=80&w=1000&auto=format&fit=crop" 
            alt="Fashion" 
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent" />
          <div className="absolute bottom-0 left-0 p-6">
            <div className="flex items-center gap-2 text-orange-400 mb-2">
              <Sparkles className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-wider">Trending</span>
            </div>
            <h3 className="text-white text-xl font-bold mb-1">Habesha Fashion</h3>
            <p className="text-slate-300 text-sm flex items-center gap-1 group-hover:text-white transition-colors">
              Explore Collection <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </p>
          </div>
        </div>

        {/* Card 3: Groceries */}
        <div 
          onClick={() => onCategorySelect('Groceries')}
          className="group relative h-64 bg-white rounded-3xl shadow-xl overflow-hidden cursor-pointer"
        >
          <img 
            src="https://images.unsplash.com/photo-1610632380989-680fe40816c6?q=80&w=1000&auto=format&fit=crop" 
            alt="Coffee" 
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent" />
          <div className="absolute bottom-0 left-0 p-6">
            <div className="flex items-center gap-2 text-orange-400 mb-2">
              <Coffee className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-wider">Organic</span>
            </div>
            <h3 className="text-white text-xl font-bold mb-1">Premium Coffee</h3>
            <p className="text-slate-300 text-sm flex items-center gap-1 group-hover:text-white transition-colors">
              Taste Tradition <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default FeaturedCollection;