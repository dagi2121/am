import React from 'react';
import { Store, ArrowRight, Sparkles } from 'lucide-react';

interface PromoBannerProps {
  onBecomeSeller: () => void;
}

const PromoBanner: React.FC<PromoBannerProps> = ({ onBecomeSeller }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 mb-4">
      <div className="relative overflow-hidden rounded-3xl bg-slate-900 shadow-2xl">
        {/* Background Effects */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 rounded-full bg-orange-500/20 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-60 h-60 rounded-full bg-blue-500/20 blur-3xl"></div>
        
        <div className="relative p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex-1 text-center md:text-left">
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-bold uppercase tracking-widest mb-4">
              <Sparkles className="w-3 h-3 mr-2" />
              For Business
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Sell on <span className="text-orange-500">Addis-market</span>
            </h2>
            <p className="text-slate-400 text-lg max-w-xl">
              Create your verified Shop Owner account instantly. List your products in front of thousands of customers with zero upfront fees.
            </p>
          </div>

          <div className="flex-shrink-0">
            <button 
              onClick={onBecomeSeller}
              className="group relative px-8 py-4 bg-white text-slate-900 font-bold rounded-xl hover:bg-orange-50 transition-all shadow-lg hover:shadow-orange-500/20 hover:-translate-y-1 flex items-center"
            >
              <Store className="w-5 h-5 mr-2 text-orange-600" />
              Start Selling
              <ArrowRight className="w-5 h-5 ml-2 text-slate-400 group-hover:text-orange-600 group-hover:translate-x-1 transition-all" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PromoBanner;