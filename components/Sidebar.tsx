import React from 'react';
import { 
  Car, 
  Home as HomeIcon, 
  Smartphone, 
  Laptop, 
  Armchair, 
  Shirt, 
  Sparkles, 
  Wrench, 
  Hammer, 
  Briefcase, 
  Dumbbell, 
  Grid, 
  ChevronRight 
} from 'lucide-react';

interface SidebarProps {
  activeCategory: string;
  onSelectCategory: (category: string) => void;
  t: any;
}

const SIDEBAR_ITEMS = [
  { key: 'Vehicles', icon: Car, count: '20k+' },
  { key: 'Property', icon: HomeIcon, count: '20k+' },
  { key: 'Mobile Phones & Tablets', icon: Smartphone, count: '36k+' },
  { key: 'Electronics', icon: Laptop, count: '379k+' },
  { key: 'Home, Furniture & Appliances', icon: Armchair, count: '60k+' },
  { key: 'Fashion', icon: Shirt, count: '40k+' },
  { key: 'Beauty & Personal Care', icon: Sparkles, count: '36k+' },
  { key: 'Services', icon: Wrench, count: '2k+' },
  { key: 'Repair & Construction', icon: Hammer, count: '12k+' },
  { key: 'Commercial Equipment', icon: Briefcase, count: '70k+' },
  { key: 'Leisure & Activities', icon: Dumbbell, count: '12k+' },
];

const Sidebar: React.FC<SidebarProps> = ({ activeCategory, onSelectCategory, t }) => {
  return (
    <div className="w-full lg:w-72 flex-shrink-0">
      
      {/* Mobile/Tablet View: Horizontal Scrollable Chips */}
      <div className="lg:hidden w-full mb-2">
        <div className="flex overflow-x-auto gap-3 pb-4 -mx-4 px-4 sm:mx-0 sm:px-0 no-scrollbar items-center">
            {/* All Categories Chip */}
             <button 
                onClick={() => onSelectCategory('All')}
                className={`flex-shrink-0 flex items-center gap-2 px-5 py-2.5 rounded-full border text-sm font-bold transition-all shadow-sm ${
                    activeCategory === 'All' 
                    ? 'bg-orange-600 text-white border-orange-600 shadow-orange-200' 
                    : 'bg-white text-slate-700 border-slate-200 hover:border-orange-300'
                }`}
            >
                <Grid className="w-4 h-4" />
                {t.allCategories}
            </button>

            {/* Other Categories Chips */}
            {SIDEBAR_ITEMS.map((cat) => (
               <button 
                key={cat.key} 
                onClick={() => onSelectCategory(cat.key)}
                className={`flex-shrink-0 flex items-center gap-2 px-5 py-2.5 rounded-full border text-sm font-bold transition-all shadow-sm ${
                    activeCategory === cat.key
                    ? 'bg-orange-600 text-white border-orange-600 shadow-orange-200' 
                    : 'bg-white text-slate-700 border-slate-200 hover:border-orange-300'
                }`}
            >
                <cat.icon className="w-4 h-4" />
                {t[cat.key] || cat.key}
            </button> 
            ))}
        </div>
      </div>

      {/* Desktop View: Vertical Sticky Sidebar */}
      <div className="hidden lg:block bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden sticky top-24">
        <div className="p-4 bg-slate-50 border-b border-slate-200 font-bold text-slate-800">
          {t.categories}
        </div>
        
        {/* All Categories Button */}
        <button 
            onClick={() => onSelectCategory('All')}
            className={`w-full flex items-center justify-between p-4 hover:bg-slate-50 transition-colors group border-b border-slate-100 ${activeCategory === 'All' ? 'bg-orange-50' : ''}`}
        >
            <div className="flex items-center gap-4">
               <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${activeCategory === 'All' ? 'bg-orange-100 text-orange-600' : 'bg-slate-100 text-slate-500 group-hover:bg-green-50 group-hover:text-green-600'}`}>
                  <Grid className="w-5 h-5" />
               </div>
               <div className="text-left">
                  <div className={`text-sm font-bold ${activeCategory === 'All' ? 'text-orange-700' : 'text-slate-700 group-hover:text-green-700'}`}>{t.allCategories}</div>
               </div>
            </div>
        </button>

        {/* Dynamic Categories */}
        {SIDEBAR_ITEMS.map((cat, index) => (
          <button 
            key={cat.key} 
            onClick={() => onSelectCategory(cat.key)}
            className={`w-full flex items-center justify-between p-4 hover:bg-slate-50 transition-colors group ${
              index !== SIDEBAR_ITEMS.length - 1 ? 'border-b border-slate-100' : ''
            } ${activeCategory === cat.key ? 'bg-orange-50' : ''}`}
          >
            <div className="flex items-center gap-4">
               <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${activeCategory === cat.key ? 'bg-orange-100 text-orange-600' : 'bg-slate-100 text-slate-500 group-hover:bg-green-50 group-hover:text-green-600'}`}>
                  <cat.icon className="w-5 h-5" />
               </div>
               <div className="text-left">
                  <div className={`text-sm font-bold ${activeCategory === cat.key ? 'text-orange-700' : 'text-slate-700 group-hover:text-green-700'}`}>
                    {/* Translate the category name if available, otherwise fallback to key */}
                    {t[cat.key] || cat.key}
                  </div>
                  <div className="text-xs text-slate-400">{cat.count} ads</div>
               </div>
            </div>
            <ChevronRight className={`w-4 h-4 ${activeCategory === cat.key ? 'text-orange-500' : 'text-slate-300 group-hover:text-green-500'}`} />
          </button>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;