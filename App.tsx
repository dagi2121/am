
import React, { useState, useMemo, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import ChatAssistant from './components/ChatAssistant';
import VisualSearch from './components/VisualSearch';
import SellerModal from './components/SellerModal';
import PromoBanner from './components/PromoBanner';
import FeaturedCollection from './components/FeaturedCollection';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';
import SellerDashboard from './components/SellerDashboard';
import ProductReviews from './components/ProductReviews';
import AuthSelection from './components/AuthSelection';
import BuyerLogin from './components/BuyerLogin';
import BuyerSignup from './components/BuyerSignup';
import UserProfile from './components/UserProfile';
import Sidebar from './components/Sidebar';
import ContactSellerModal from './components/ContactSellerModal';
import { TRANSLATIONS } from './constants';
import { ProductsDB, UserDB } from './services/db';
import { Product, ViewState } from './types';
import { 
  ArrowLeft, ArrowUpDown, ChevronDown, X, Star, Phone, Flag, Clock, MapPin, ShieldCheck, Share2, MessageCircle, CheckCircle, Sparkles, Loader2
} from 'lucide-react';

function App() {
  const [view, setView] = useState<ViewState>(ViewState.HOME);
  
  // Data State
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [comparisonList, setComparisonList] = useState<Product[]>([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [isVisualSearchOpen, setIsVisualSearchOpen] = useState(false);
  const [isSellerModalOpen, setIsSellerModalOpen] = useState(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  
  // Language State
  const [language, setLanguage] = useState<'en' | 'am'>('en');
  const t = TRANSLATIONS[language]; // Current translation object

  // Chat & Contact State
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatPrefill, setChatPrefill] = useState('');
  const [showPhone, setShowPhone] = useState(false);
  const [requestSent, setRequestSent] = useState(false);
  const [isContactSellerOpen, setIsContactSellerOpen] = useState(false);

  // User & Seller Session State
  const [userSession, setUserSession] = useState<{
    name: string; 
    email: string;
    phone?: string;
    gender?: string;
    dob?: string;
  } | null>(null);
  
  const [sellerSession, setSellerSession] = useState<{name: string, id: string} | null>(null);
  const [sellerModalStep, setSellerModalStep] = useState<'plans' | 'list' | 'login'>('plans');

  // -- Initial Data Load --
  useEffect(() => {
    const initData = async () => {
      setIsLoading(true);
      try {
        // Initialize DB (seeds if empty) and fetch
        const loadedProducts = await ProductsDB.getAll();
        setProducts(loadedProducts);
        
        // Check for persisting user session
        const savedUser = await UserDB.getUser();
        if (savedUser) {
           setUserSession(savedUser);
        }
      } catch (error) {
        console.error("Failed to load data", error);
      } finally {
        setIsLoading(false);
      }
    };
    initData();
  }, []);

  // Reset contact interactions when product changes
  useEffect(() => {
    setShowPhone(false);
    setRequestSent(false);
  }, [selectedProduct]);

  // -- Derived State --
  const filteredProducts = useMemo(() => {
    // 1. Filter
    let result = products.filter(product => {
      // Map sidebar categories to internal product categories
      let categoryMatch = false;
      
      // We compare against the KEY, not the translated label, to keep logic stable
      if (activeCategory === 'All') {
        categoryMatch = true;
      } else if (activeCategory === 'Home, Furniture & Appliances') {
        categoryMatch = product.category === 'Home';
      } else if (activeCategory === 'Beauty & Personal Care') {
        categoryMatch = product.category === 'Beauty';
      } else if (activeCategory === 'Mobile Phones & Tablets') {
         categoryMatch = product.category === 'Mobile Phones & Tablets' || 
                        (product.category === 'Electronics' && product.tags.some(t => t.includes('phone') || t.includes('tablet')));
      } else if (activeCategory === 'Electronics') {
         categoryMatch = product.category === 'Electronics';
      } else {
        // Direct match
        categoryMatch = product.category === activeCategory;
      }

      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            product.tags.some(tag => tag.includes(searchQuery.toLowerCase()));
      return categoryMatch && matchesSearch;
    });

    // 2. Sort
    result = [...result]; 
    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        // Natural order is usually newest first if prepended, or we could sort by ID/Date
        break;
      default:
        // 'featured'
        result.sort((a, b) => (b.isPromoted ? 1 : 0) - (a.isPromoted ? 1 : 0));
        break;
    }

    return result;
  }, [products, activeCategory, searchQuery, sortBy]);

  // -- Handlers --
  const handleToggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'am' : 'en');
  };

  const handleToggleCompare = (product: Product) => {
    setComparisonList(prev => {
      const exists = prev.find(p => p.id === product.id);
      if (exists) {
        return prev.filter(p => p.id !== product.id);
      }
      if (prev.length >= 4) {
        alert("You can only compare up to 4 items at a time.");
        return prev;
      }
      return [...prev, product];
    });
  };

  const handleVisualSearchResults = (keywords: string[]) => {
    if (keywords.length > 0) {
      setSearchQuery(keywords[0]);
      setView(ViewState.HOME);
      document.getElementById('product-grid')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleAddProduct = async (newProduct: Product) => {
    // Attach seller ID if logged in, otherwise system/admin
    const productWithSeller = {
       ...newProduct,
       sellerId: sellerSession ? sellerSession.id : 'admin' 
    };
    
    // Save to DB
    await ProductsDB.add(productWithSeller);
    
    // Update Local State
    setProducts(prev => [productWithSeller, ...prev]); 
    
    // If we are in Dashboard views, don't scroll to grid
    if (view === ViewState.HOME) {
       document.getElementById('product-grid')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleUpdateProduct = async (updatedProduct: Product) => {
    // Save to DB
    await ProductsDB.update(updatedProduct);
    
    // Update State
    setProducts(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p));
    setComparisonList(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p));
    if (selectedProduct?.id === updatedProduct.id) {
        setSelectedProduct(updatedProduct);
    }
  };

  const handleRemoveProduct = async (id: string) => {
    if (confirm("Are you sure you want to delete this product?")) {
      await ProductsDB.delete(id);
      setProducts(prev => prev.filter(p => p.id !== id));
      setComparisonList(prev => prev.filter(p => p.id !== id));
    }
  };

  const handleAdminLogin = () => {
    setIsAdminLoggedIn(true);
    setView(ViewState.ADMIN_DASHBOARD);
  };

  const handleAdminLogout = () => {
    setIsAdminLoggedIn(false);
    setView(ViewState.HOME);
  };

  const handleSellerLogin = (name: string, id: string) => {
    setSellerSession({ name, id });
    setView(ViewState.SELLER_DASHBOARD);
  };

  const handleSellerLogout = () => {
    setSellerSession(null);
    setView(ViewState.HOME);
  };

  const handleUserLogout = async () => {
    await UserDB.logout();
    setUserSession(null);
    setSellerSession(null);
    setView(ViewState.HOME);
  };
  
  const handleUpdateUserProfile = async (data: any) => {
    const updated = userSession ? ({ ...userSession, ...data }) : data;
    await UserDB.saveUser(updated);
    setUserSession(updated);
  };

  const handleStartChat = () => {
    if (selectedProduct) {
      setIsContactSellerOpen(true);
    }
  };

  const handleRequestCallback = () => {
    setRequestSent(true);
    // In a real app, this would send an API request
    setTimeout(() => {
        alert("Request sent successfully! The seller will contact you shortly.");
    }, 500);
  };
  
  const handleAuthContinue = (type: 'buyer' | 'seller') => {
    if (type === 'buyer') {
      setView(ViewState.BUYER_SIGNUP);
    } else {
      // Seller selected - open plans
      setView(ViewState.HOME); // Go back to home context underneath modal
      setSellerModalStep('plans');
      setIsSellerModalOpen(true);
    }
  };

  const handleAuthSignIn = () => {
    // Go to Buyer Login by default for "Sign In" from the selection screen
    setView(ViewState.BUYER_LOGIN);
  };

  const handleBuyerLoginSuccess = async () => {
      // Mock login success 
      const mockUser = { name: 'malefya 01', email: 'malefya88@gmail.com' };
      await UserDB.saveUser(mockUser);
      setUserSession(mockUser);
      setView(ViewState.HOME);
  };

  // -- Render Helpers --

  const renderProductDetail = () => {
    if (!selectedProduct) return null;
    const relatedProducts = products.filter(p => 
      p.id !== selectedProduct.id && 
      (p.category === selectedProduct.category || p.tags.some(tag => selectedProduct.tags.includes(tag)))
    ).slice(0, 4);

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-slate-50 min-h-screen animate-in fade-in slide-in-from-bottom-4 duration-500">
        {/* Navigation Breadcrumb / Back */}
        <div className="flex items-center justify-between mb-6">
            <button 
            onClick={() => setView(ViewState.HOME)}
            className="flex items-center text-slate-500 hover:text-slate-900 transition-colors font-medium"
            >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Results
            </button>
            <div className="flex gap-2">
                <button className="p-2 text-slate-400 hover:text-orange-600 hover:bg-orange-50 rounded-full transition-colors" title="Share"><Share2 className="w-5 h-5"/></button>
                <button 
                  onClick={() => handleToggleCompare(selectedProduct)} 
                  className={`p-2 rounded-full transition-colors ${comparisonList.some(p => p.id === selectedProduct.id) ? 'text-orange-600 bg-orange-50' : 'text-slate-400 hover:text-orange-600 hover:bg-orange-50'}`}
                  title="Compare"
                >
                    <ArrowUpDown className="w-5 h-5"/>
                </button>
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* LEFT COLUMN - MAIN CONTENT */}
          <div className="lg:col-span-2 space-y-6">
             {/* Main Image */}
             <div className="aspect-[4/3] w-full bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-200 relative group">
                <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-cover" />
                <div className="absolute bottom-4 left-4 bg-black/50 text-white px-3 py-1 rounded-lg text-xs font-bold backdrop-blur-md">
                    1/3
                </div>
             </div>

             {/* Product Info Header */}
             <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                <div className="flex flex-wrap gap-2 mb-3">
                    {selectedProduct.tags.map(tag => (
                        <span key={tag} className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-bold rounded-full uppercase tracking-wide">{tag}</span>
                    ))}
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">{selectedProduct.name}</h1>
                <div className="flex items-center gap-4 text-sm text-slate-500 mt-2 border-b border-slate-100 pb-4 mb-4">
                    <span className="flex items-center gap-1"><Clock className="w-4 h-4"/> Posted 2 hours ago</span>
                    <span className="flex items-center gap-1"><MapPin className="w-4 h-4"/> {selectedProduct.location || 'Addis Ababa, Bole'}</span>
                </div>
                <div className="flex items-center gap-2">
                     <span className="text-3xl font-bold text-orange-600">ETB {selectedProduct.price.toLocaleString()}</span>
                     {selectedProduct.price > 100 && <span className="text-sm text-slate-400 line-through">ETB {(selectedProduct.price * 1.2).toFixed(0)}</span>}
                </div>
             </div>

             {/* Description */}
             <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                <h2 className="text-xl font-bold text-slate-900 mb-4">Description</h2>
                <p className="text-slate-600 leading-relaxed whitespace-pre-line">{selectedProduct.description}</p>
             </div>
             
             {/* Reviews */}
             <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden px-6 pb-6">
                <ProductReviews productId={selectedProduct.id} />
             </div>
          </div>

          {/* RIGHT COLUMN - SIDEBAR ACTIONS */}
          <div className="lg:col-span-1 space-y-4">
              {/* Price & Call To Action Card */}
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                  <div className="mb-6">
                      <p className="text-slate-500 text-sm font-medium mb-1">Price</p>
                      <h2 className="text-3xl font-extrabold text-slate-900">ETB {selectedProduct.price.toLocaleString()}</h2>
                      <div className="mt-2 inline-block bg-orange-50 text-orange-700 text-xs px-2 py-1 rounded border border-orange-100 font-bold">
                         Market: ETB {selectedProduct.price.toLocaleString()} ~ {(selectedProduct.price * 1.1).toFixed(0)}
                      </div>
                  </div>

                  <button 
                    onClick={handleRequestCallback}
                    disabled={requestSent}
                    className={`w-full py-3 border-2 font-bold rounded-xl transition-all flex items-center justify-center gap-2 ${
                        requestSent 
                        ? 'bg-orange-50 border-orange-200 text-orange-700 cursor-default'
                        : 'bg-white border-orange-500 text-orange-600 hover:bg-orange-50'
                    }`}
                  >
                      {requestSent ? <><CheckCircle className="w-5 h-5"/> Request Sent</> : 'Request call back'}
                  </button>
              </div>

              {/* Seller Profile Card */}
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                  <div className="flex items-center gap-4 mb-6">
                      <div className="w-14 h-14 bg-slate-900 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-slate-900/20">
                          {selectedProduct.sellerId === 'system' ? 'AM' : 'VS'}
                      </div>
                      <div>
                          <h3 className="font-bold text-slate-900">{selectedProduct.sellerId === 'system' ? 'Addis Market Official' : 'Verified Seller'}</h3>
                          <div className="flex items-center gap-1 text-xs text-slate-500 mt-0.5">
                             <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
                             Active now
                          </div>
                      </div>
                  </div>

                  <div className="space-y-3">
                      <button 
                        onClick={() => setShowPhone(!showPhone)}
                        className={`w-full py-3.5 font-bold rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 ${
                            showPhone 
                            ? 'bg-slate-900 text-white shadow-slate-900/20' 
                            : 'bg-orange-600 hover:bg-orange-700 text-white shadow-orange-600/20'
                        }`}
                      >
                          <Phone className="w-5 h-5" />
                          {showPhone ? '+251 911 234 567' : 'Show contact'}
                      </button>
                      <button 
                        onClick={handleStartChat}
                        className="w-full py-3.5 bg-white border-2 border-orange-600 text-orange-600 hover:bg-orange-50 font-bold rounded-xl transition-all flex items-center justify-center gap-2"
                      >
                          <MessageCircle className="w-5 h-5" />
                          Start chat
                      </button>
                  </div>
              </div>

              {/* Safety Tips */}
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                  <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                      <ShieldCheck className="w-5 h-5 text-slate-400" />
                      Safety tips
                  </h3>
                  <ul className="space-y-3 text-sm text-slate-600">
                      <li className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-slate-300 rounded-full mt-1.5 shrink-0"></div>
                          Avoid paying in advance, even for delivery
                      </li>
                      <li className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-slate-300 rounded-full mt-1.5 shrink-0"></div>
                          Meet with the seller at a safe public place
                      </li>
                      <li className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-slate-300 rounded-full mt-1.5 shrink-0"></div>
                          Inspect the item before purchasing
                      </li>
                  </ul>
              </div>

              {/* Report Actions */}
              <div className="grid grid-cols-2 gap-3">
                  <button className="py-2.5 px-4 bg-white border border-blue-200 text-blue-600 font-bold text-sm rounded-xl hover:bg-blue-50 transition-colors">
                      Mark unavailable
                  </button>
                  <button className="py-2.5 px-4 bg-white border border-red-200 text-red-600 font-bold text-sm rounded-xl hover:bg-red-50 transition-colors flex items-center justify-center gap-2">
                      <Flag className="w-4 h-4" />
                      Report Abuse
                  </button>
              </div>
          </div>
        </div>

        {/* Related Products Section */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">More from this category</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map(product => (
                <ProductCard 
                  key={product.id} product={product} 
                  onSelect={(p) => { setSelectedProduct(p); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  onToggleCompare={handleToggleCompare}
                  isInComparison={comparisonList.some(comp => comp.id === product.id)}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderComparison = () => {
     if (comparisonList.length === 0) {
      return (
        <div className="max-w-7xl mx-auto px-4 py-24 text-center">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-slate-100 rounded-full mb-6">
            <ArrowUpDown className="w-10 h-10 text-slate-400 rotate-90" />
          </div>
          <h2 className="text-3xl font-bold text-slate-900 mb-4">No Items to Compare</h2>
          <p className="text-slate-500 mb-8 max-w-md mx-auto">Add items to your comparison list to see their specifications side-by-side.</p>
          <button onClick={() => setView(ViewState.HOME)} className="px-8 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-colors">Browse Products</button>
        </div>
      );
    }
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <button onClick={() => setView(ViewState.HOME)} className="flex items-center text-slate-500 hover:text-slate-900 mb-8 transition-colors"><ArrowLeft className="w-5 h-5 mr-2" /> Back to Market</button>
        <h1 className="text-3xl font-bold text-slate-900 mb-8">Compare Products ({comparisonList.length})</h1>
        <div className="overflow-x-auto pb-6">
          <div className="min-w-[800px] border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-sm">
            <div className="grid divide-x divide-slate-100" style={{ gridTemplateColumns: `200px repeat(${comparisonList.length}, 1fr)` }}>
              <div className="p-6 bg-slate-50 flex items-center font-bold text-slate-900">Product Details</div>
              {comparisonList.map(product => (
                <div key={product.id} className="p-6 relative group">
                  <button onClick={() => handleToggleCompare(product)} className="absolute top-2 right-2 p-1.5 bg-slate-100 hover:bg-red-50 hover:text-red-500 rounded-full transition-colors opacity-0 group-hover:opacity-100" title="Remove"><X className="w-4 h-4" /></button>
                  <div className="aspect-square rounded-xl overflow-hidden bg-slate-100 mb-4"><img src={product.image} alt={product.name} className="w-full h-full object-cover" /></div>
                  <h3 className="font-bold text-slate-900 mb-1">{product.name}</h3>
                  <p className="text-orange-600 font-bold">${product.price.toFixed(2)}</p>
                </div>
              ))}
            </div>
            {['Category', 'Rating', 'Reviews', 'Description'].map((feature, idx) => (
              <div key={feature} className={`grid divide-x divide-slate-100 ${idx % 2 === 0 ? 'bg-slate-50/50' : 'bg-white'}`} style={{ gridTemplateColumns: `200px repeat(${comparisonList.length}, 1fr)` }}>
                <div className="p-4 px-6 text-sm font-semibold text-slate-500 flex items-center">{feature}</div>
                {comparisonList.map(product => (
                  <div key={`${product.id}-${feature}`} className="p-4 px-6 text-sm text-slate-700 flex items-center">
                    {feature === 'Category' && <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 font-medium text-xs uppercase tracking-wide">{product.category}</span>}
                    {feature === 'Rating' && <span className="flex items-center text-yellow-500 font-bold">{product.rating} <Star className="w-3 h-3 ml-1 fill-current" /></span>}
                    {feature === 'Reviews' && `${product.reviews} verified reviews`}
                    {feature === 'Description' && <p className="line-clamp-4 text-xs leading-relaxed text-slate-500">{product.description}</p>}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const renderHome = () => (
    <>
      <Hero onShopNow={() => document.getElementById('product-grid')?.scrollIntoView({ behavior: 'smooth' })} language={language} />
      <FeaturedCollection onCategorySelect={(category) => { setActiveCategory(category); document.getElementById('product-grid')?.scrollIntoView({ behavior: 'smooth' }); }} />
      
      <div id="product-grid" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col lg:flex-row gap-8">
        
        {/* Sidebar Component */}
        <Sidebar 
          activeCategory={activeCategory} 
          onSelectCategory={(cat) => { setActiveCategory(cat); document.getElementById('product-grid')?.scrollIntoView({ behavior: 'smooth' }); }} 
          t={t}
        />

        {/* Main Content Area */}
        <div className="flex-1 space-y-12 min-h-[600px]">
            
            {isLoading && (
               <div className="flex flex-col items-center justify-center py-24 text-slate-400">
                  <Loader2 className="w-10 h-10 animate-spin mb-4 text-orange-500" />
                  <p>Loading marketplace...</p>
               </div>
            )}

            {!isLoading && (
              <>
                {/* Section 1: Trending Ads */}
                {activeCategory === 'All' && !searchQuery && (
                <div>
                  <div className="flex justify-between items-center mb-6">
                        <div>
                            <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                                <Sparkles className="w-6 h-6 text-orange-500" />
                                {t.trendingAds}
                            </h2>
                            <p className="text-sm text-slate-500">{t.trendingSub}</p>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {/* Filter trending items (usually mock items with id 't*') */}
                        {products.filter(p => p.id.startsWith('t')).map(product => (
                            <ProductCard 
                              key={product.id} 
                              product={product} 
                              onSelect={(p) => { setSelectedProduct(p); setView(ViewState.PRODUCT_DETAIL); window.scrollTo({ top: 0, behavior: 'smooth' }); }} 
                              onToggleCompare={handleToggleCompare} 
                              isInComparison={comparisonList.some(comp => comp.id === product.id)} 
                            />
                        ))}
                    </div>
                </div>
                )}

                {/* Section 2: Explore Collection */}
                <div>
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4 pb-4 border-b border-slate-100">
                        <div>
                            <h2 className="text-2xl font-bold text-slate-900">
                              {activeCategory === 'All' ? t.exploreCollection : (t[activeCategory] || activeCategory)}
                            </h2>
                            <p className="text-sm text-slate-500">
                              {activeCategory === 'All' ? t.exploreSub : `Browse top deals in ${t[activeCategory] || activeCategory}`}
                            </p>
                        </div>
                        
                        <div className="flex items-center gap-3">
                            <div className="relative min-w-[180px]">
                                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="appearance-none w-full bg-white border border-slate-200 text-slate-700 text-sm rounded-xl focus:ring-orange-500 focus:border-orange-500 block pl-4 pr-10 py-2.5 cursor-pointer hover:border-slate-300 transition-colors">
                                    <option value="featured">Sort: Featured</option>
                                    <option value="newest">Newest Arrivals</option>
                                    <option value="price-asc">Price: Low to High</option>
                                    <option value="price-desc">Price: High to Low</option>
                                    <option value="rating">Top Rated</option>
                                </select>
                                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
                            </div>
                        </div>
                    </div>

                    {(searchQuery || activeCategory !== 'All') && (
                    <div className="mb-8 flex items-center justify-between bg-orange-50 px-4 py-3 rounded-xl border border-orange-100">
                        <span className="text-orange-800">
                          {searchQuery ? (
                            <>Showing results for: <strong>"{searchQuery}"</strong></>
                          ) : (
                            <>{t.filterBy}: <strong>{t[activeCategory] || activeCategory}</strong></>
                          )}
                        </span>
                        <button onClick={() => { setSearchQuery(''); setActiveCategory('All'); }} className="text-orange-600 text-sm font-medium hover:underline">{t.clearFilters}</button>
                    </div>
                    )}

                    {filteredProducts.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {filteredProducts.map(product => (
                        <ProductCard key={product.id} product={product} onSelect={(p) => { setSelectedProduct(p); setView(ViewState.PRODUCT_DETAIL); }} onToggleCompare={handleToggleCompare} isInComparison={comparisonList.some(comp => comp.id === product.id)} />
                        ))}
                    </div>
                    ) : (
                    <div className="text-center py-20 bg-slate-50 rounded-3xl border border-dashed border-slate-300">
                        <p className="text-slate-500 text-lg">{t.noProducts}</p>
                        <button onClick={() => {setSearchQuery(''); setActiveCategory('All'); setSortBy('featured');}} className="mt-4 text-orange-600 font-semibold hover:underline">{t.resetFilters}</button>
                    </div>
                    )}
                </div>
              </>
            )}

        </div>
      </div>
    </>
  );

  // -- Views Routing --
  if (view === ViewState.AUTH_SELECTION) {
    return (
        <>
            <Header 
                comparisonCount={comparisonList.length}
                onNavigate={(v) => { setView(v); setSelectedProduct(null); }}
                onSearchClick={() => setIsVisualSearchOpen(true)}
                onJoinClick={() => setView(ViewState.AUTH_SELECTION)}
                onOpenComparison={() => setView(ViewState.COMPARISON)}
                activeCategory={activeCategory}
                onSelectCategory={setActiveCategory}
                sellerSession={sellerSession}
                onSellerDashboardClick={() => setView(ViewState.SELLER_DASHBOARD)}
                userSession={userSession}
                onUserLogout={handleUserLogout}
                language={language}
                onToggleLanguage={handleToggleLanguage}
                t={t}
            />
            <AuthSelection onContinue={handleAuthContinue} onSignIn={handleAuthSignIn} />
        </>
    );
  }

  if (view === ViewState.BUYER_LOGIN) {
      return <BuyerLogin 
                onLogin={handleBuyerLoginSuccess} 
                onSignUpClick={() => setView(ViewState.BUYER_SIGNUP)} 
                onGoogleClick={handleBuyerLoginSuccess}
             />;
  }

  if (view === ViewState.BUYER_SIGNUP) {
      return <BuyerSignup 
                onSignup={handleBuyerLoginSuccess} 
                onSignInClick={() => setView(ViewState.BUYER_LOGIN)}
                onGoogleClick={handleBuyerLoginSuccess}
             />;
  }
  
  if (view === ViewState.USER_PROFILE) {
      return (
        <>
           <Header 
                comparisonCount={comparisonList.length}
                onNavigate={(v) => { setView(v); setSelectedProduct(null); }}
                onSearchClick={() => setIsVisualSearchOpen(true)}
                onJoinClick={() => setView(ViewState.AUTH_SELECTION)}
                onOpenComparison={() => setView(ViewState.COMPARISON)}
                activeCategory={activeCategory}
                onSelectCategory={setActiveCategory}
                sellerSession={sellerSession}
                onSellerDashboardClick={() => setView(ViewState.SELLER_DASHBOARD)}
                userSession={userSession}
                onUserLogout={handleUserLogout}
                language={language}
                onToggleLanguage={handleToggleLanguage}
                t={t}
            />
           <UserProfile 
              userSession={userSession} 
              onLogout={handleUserLogout} 
              onUpdateProfile={handleUpdateUserProfile}
           />
        </>
      );
  }

  if (view === ViewState.ADMIN_LOGIN) return <AdminLogin onLogin={handleAdminLogin} onCancel={() => setView(ViewState.HOME)} />;
  if (view === ViewState.ADMIN_DASHBOARD && isAdminLoggedIn) return <AdminDashboard products={products} onRemoveProduct={handleRemoveProduct} onAddProductClick={() => { setSellerModalStep('list'); setIsSellerModalOpen(true); }} onLogout={handleAdminLogout} />;
  
  if (view === ViewState.SELLER_DASHBOARD && sellerSession) {
    return (
      <>
         <SellerDashboard 
            sellerName={sellerSession.name}
            sellerId={sellerSession.id}
            products={products}
            onRemoveProduct={handleRemoveProduct}
            onUpdateProduct={handleUpdateProduct}
            onAddProductClick={() => { setSellerModalStep('list'); setIsSellerModalOpen(true); }}
            onLogout={handleSellerLogout}
            onUpdateProfile={(newName) => setSellerSession(prev => prev ? ({ ...prev, name: newName }) : null)}
         />
         {/* Allow adding products from seller dashboard */}
         <SellerModal 
            isOpen={isSellerModalOpen}
            onClose={() => setIsSellerModalOpen(false)}
            onAddProduct={handleAddProduct}
            onLogin={handleSellerLogin}
            initialStep={sellerModalStep as 'plans' | 'list'}
            currentSellerName={sellerSession?.name}
            currentSellerId={sellerSession?.id}
          />
      </>
    );
  }

  // Common Layout
  return (
    <div className="min-h-screen bg-white">
      <Header 
        comparisonCount={comparisonList.length}
        onNavigate={(v) => { setView(v); setSelectedProduct(null); }}
        onSearchClick={() => setIsVisualSearchOpen(true)}
        onJoinClick={() => setView(ViewState.AUTH_SELECTION)}
        onOpenComparison={() => setView(ViewState.COMPARISON)}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        sellerSession={sellerSession}
        onSellerDashboardClick={() => setView(ViewState.SELLER_DASHBOARD)}
        userSession={userSession}
        onUserLogout={handleUserLogout}
        language={language}
        onToggleLanguage={handleToggleLanguage}
        t={t}
      />

      <main>
        {view === ViewState.HOME && renderHome()}
        {view === ViewState.PRODUCT_DETAIL && renderProductDetail()}
        {view === ViewState.COMPARISON && renderComparison()}
      </main>

      <ChatAssistant 
        products={products} 
        isOpen={isChatOpen}
        onOpen={() => setIsChatOpen(true)}
        onClose={() => setIsChatOpen(false)}
        prefillMessage={chatPrefill}
      />
      
      <VisualSearch isOpen={isVisualSearchOpen} onClose={() => setIsVisualSearchOpen(false)} onSearch={handleVisualSearchResults} />

      <SellerModal 
        isOpen={isSellerModalOpen}
        onClose={() => setIsSellerModalOpen(false)}
        onAddProduct={handleAddProduct}
        onLogin={handleSellerLogin}
        initialStep={sellerModalStep as 'plans' | 'list'}
        currentSellerName={sellerSession?.name}
        currentSellerId={sellerSession?.id}
      />

      <ContactSellerModal 
        isOpen={isContactSellerOpen}
        onClose={() => setIsContactSellerOpen(false)}
        product={selectedProduct}
        userSession={userSession}
      />

      <div className="bg-slate-50 pb-12 pt-1">
        <PromoBanner onBecomeSeller={() => setView(ViewState.AUTH_SELECTION)} />
      </div>
      
      <footer className="bg-slate-900 text-slate-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
          <div>
            <span className="text-white font-bold text-lg block mb-4">Addis-market</span>
            <p className="mb-4">Bridging tradition and technology. The premium marketplace for Ethiopian goods.</p>
            <button onClick={() => setView(ViewState.ADMIN_LOGIN)} className="text-slate-600 hover:text-slate-300 text-xs transition-colors">Admin Login</button>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Customer Care</h4>
            <ul className="space-y-2"><li>Shipping & Returns</li><li>Terms of Service</li><li>Privacy Policy</li></ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <p>Addis Ababa, Ethiopia</p>
            <p>support@addismarket.com</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
