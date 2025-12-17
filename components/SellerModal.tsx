import React, { useState, useEffect, useRef } from 'react';
import { X, Store, CheckCircle, Loader2, Package, Check, Shield, Zap, Lock, LogIn, Crown, Sparkles, ChevronDown, Upload, Image as ImageIcon } from 'lucide-react';
import { Product } from '../types';
import PaymentModal from './PaymentModal';

interface SellerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddProduct: (product: Product) => void;
  onLogin?: (name: string, id: string) => void;
  initialStep?: 'plans' | 'list';
  currentSellerName?: string;
  currentSellerId?: string;
}

const SellerModal: React.FC<SellerModalProps> = ({ 
  isOpen, 
  onClose, 
  onAddProduct, 
  onLogin,
  initialStep = 'plans',
  currentSellerName,
  currentSellerId
}) => {
  const [step, setStep] = useState<'plans' | 'register' | 'list' | 'login'>('plans');
  const [isLoading, setIsLoading] = useState(false);
  const [shopName, setShopName] = useState('');
  const [shopId, setShopId] = useState('');
  const [selectedPlan, setSelectedPlan] = useState('Free');
  const [billingCycle, setBillingCycle] = useState<'1month' | '3months'>('1month');

  // Payment State
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [pendingPlan, setPendingPlan] = useState<{name: string, price: number} | null>(null);

  // Login State
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Product Form State
  const [productName, setProductName] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('Electronics');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000&auto=format&fit=crop');
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setStep(initialStep);
      // Pre-fill seller info if logged in
      if (currentSellerName) setShopName(currentSellerName);
      if (currentSellerId) setShopId(currentSellerId);
    }
  }, [isOpen, initialStep, currentSellerName, currentSellerId]);

  if (!isOpen) return null;

  // Helper to calculate pricing
  const calculatePrice = (plan: 'Free' | 'Basic' | 'Premium' | 'VIP') => {
    const basePrices = { Free: 0, Basic: 999, Premium: 2299, VIP: 4499 };
    // Visual anchor prices for "Original" comparison (what it "should" cost without any deals)
    const anchorPrices = { Free: 0, Basic: 999, Premium: 2499, VIP: 4999 };
    
    const monthlyPrice = basePrices[plan];
    const anchorPrice = anchorPrices[plan];

    if (billingCycle === '1month') {
        return {
            final: monthlyPrice,
            original: anchorPrice !== monthlyPrice ? anchorPrice : null,
            discountLabel: plan === 'Premium' ? '-8%' : (plan === 'VIP' ? '-10%' : null)
        };
    } else {
        // 3 Months Calculation
        // Apply 15% discount on the 3-month total of the current monthly price
        const totalBase = monthlyPrice * 3;
        const discountedTotal = Math.floor(totalBase * 0.85); // 15% Off
        
        return {
            final: discountedTotal,
            original: totalBase,
            discountLabel: 'Save 15%'
        };
    }
  };

  const handlePlanSelect = (plan: 'Free' | 'Basic' | 'Premium' | 'VIP') => {
    const { final } = calculatePrice(plan);

    if (final > 0) {
       setPendingPlan({ name: plan, price: final });
       setIsPaymentOpen(true);
    } else {
       setSelectedPlan(plan);
       setStep('register');
    }
  };

  const handlePaymentSuccess = () => {
    if (pendingPlan) {
      setSelectedPlan(pendingPlan.name);
      setPendingPlan(null);
      setIsPaymentOpen(false);
      setStep('register');
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call to generate account
    setTimeout(() => {
      const randomId = `ET-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`;
      setShopId(randomId);
      setIsLoading(false);
      
      // Auto-login the user
      if (onLogin) {
        onLogin(shopName, randomId);
      }
      
      setStep('list');
    }, 1500);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      // Mock login success
      const mockName = loginEmail.split('@')[0];
      const mockId = `ET-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`;
      setIsLoading(false);
      
      if (onLogin) {
        onLogin(mockName, mockId);
      }
      onClose(); // Close modal immediately on login to show dashboard
    }, 1000);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleListProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const newProduct: Product = {
      id: Date.now().toString(),
      name: productName,
      price: parseFloat(price),
      category,
      description,
      image: imageUrl,
      rating: 5.0, // New products start with 5 stars for boost
      reviews: 0,
      tags: [category.toLowerCase(), 'new arrival', 'promoted'],
      isPromoted: true
    };
    onAddProduct(newProduct);
    onClose();
    // Reset form
    setStep('plans');
    setProductName('');
    setPrice('');
    setDescription('');
    setImageUrl('https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000&auto=format&fit=crop');
  };

  // Pricing Data for rendering
  const basicPrice = calculatePrice('Basic');
  const premiumPrice = calculatePrice('Premium');
  const vipPrice = calculatePrice('VIP');

  return (
    <>
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className={`bg-white rounded-3xl shadow-2xl w-full overflow-hidden relative flex flex-col transition-all duration-500 ${step === 'plans' ? 'max-w-6xl max-h-[90vh]' : 'max-w-lg max-h-[90vh]'}`}>
        
        {/* Header - Now Orange Themed */}
        <div className="p-6 bg-gradient-to-r from-orange-600 to-orange-500 text-white flex justify-between items-center shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/20 rounded-lg">
              <Store className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="font-bold text-lg">Shop Owner Portal</h2>
              {shopName && <p className="text-xs text-orange-100 font-semibold">{shopName}</p>}
              {!shopName && <p className="text-xs text-orange-100/80">Addis-market Partner Program</p>}
            </div>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-white/10 rounded-full transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-8 overflow-y-auto bg-slate-50">
          {step === 'login' && (
             <div className="animate-in slide-in-from-right duration-300">
              <button onClick={() => setStep('plans')} className="text-sm text-slate-400 hover:text-slate-600 mb-6 flex items-center">← Back to Plans</button>
              
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-slate-900">Seller Login</h3>
                <p className="text-slate-500 mt-2">Access your shop dashboard.</p>
              </div>

              <form onSubmit={handleLogin} className="space-y-6">
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
                    <input 
                      type="email" 
                      required
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none"
                    />
                 </div>
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Password</label>
                    <input 
                      type="password" 
                      required
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none"
                    />
                 </div>
                 <button 
                  type="submit"
                  disabled={isLoading} 
                  className="w-full py-4 bg-orange-600 text-white font-bold rounded-xl shadow-lg flex items-center justify-center hover:bg-orange-700 transition-colors"
                 >
                   {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Log In'}
                 </button>
              </form>
             </div>
          )}

          {step === 'plans' && (
            <div className="animate-in slide-in-from-right duration-300">
              <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900">Choose a Package</h3>
                  <p className="text-slate-500 mt-1">Boost your sales with our premium tools.</p>
                </div>
                
                <div className="flex items-center gap-4">
                    {/* Billing Cycle Toggle */}
                    <div className="bg-white p-1 rounded-xl border border-slate-200 flex items-center font-bold text-sm shadow-sm">
                        <button 
                        onClick={() => setBillingCycle('1month')}
                        className={`px-4 py-2 rounded-lg transition-all ${billingCycle === '1month' ? 'bg-orange-100 text-orange-700' : 'text-slate-500 hover:text-slate-900'}`}
                        >
                        1 month
                        </button>
                        <button 
                        onClick={() => setBillingCycle('3months')}
                        className={`px-4 py-2 rounded-lg transition-all ${billingCycle === '3months' ? 'bg-orange-100 text-orange-700' : 'text-slate-500 hover:text-slate-900'}`}
                        >
                        3 months
                        </button>
                    </div>
                    
                    <button onClick={() => setStep('login')} className="text-orange-600 font-bold text-sm hover:underline whitespace-nowrap ml-2">
                    Already a seller? Log in
                    </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                
                {/* Free Plan */}
                <div onClick={() => handlePlanSelect('Free')} className="bg-white rounded-2xl p-0 border border-slate-200 hover:border-orange-400 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer overflow-hidden flex flex-col h-full">
                  <div className="p-4 bg-slate-100 border-b border-slate-200">
                    <h4 className="font-bold text-slate-800 text-lg">Free</h4>
                  </div>
                  <div className="p-5 flex-1 space-y-4">
                     <div className="flex justify-between text-sm">
                        <span className="text-slate-500">Power-up</span>
                        <span className="font-bold text-orange-600">Limited ads views</span>
                     </div>
                     <div className="flex justify-between text-sm border-t border-slate-50 pt-3">
                        <span className="text-slate-500">Listings in Property</span>
                        <span className="font-bold text-orange-600">Unlimited</span>
                     </div>
                  </div>
                  <div className="p-5 pt-0 mt-auto text-right">
                     <span className="text-xl font-bold text-slate-900">Free</span>
                  </div>
                </div>

                {/* Basic Plan - Orange Themed */}
                <div onClick={() => handlePlanSelect('Basic')} className="bg-white rounded-2xl p-0 border border-orange-100 ring-1 ring-orange-100 hover:ring-orange-400 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer overflow-hidden flex flex-col h-full relative">
                  <div className="p-4 bg-orange-50 border-b border-orange-100">
                    <h4 className="font-bold text-orange-800 text-lg">Basic</h4>
                  </div>
                  <div className="p-5 flex-1 space-y-4">
                     <div className="flex justify-between text-sm">
                        <span className="text-slate-500">Power-up</span>
                        <span className="font-bold text-orange-600">2x more clients</span>
                     </div>
                     <div className="flex justify-between text-sm border-t border-slate-50 pt-3">
                        <span className="text-slate-500">Listings in Property</span>
                        <span className="font-bold text-orange-600">Unlimited</span>
                     </div>
                     <div className="flex justify-between text-sm border-t border-slate-50 pt-3 items-center">
                        <span className="text-slate-500 text-orange-600">Features</span>
                        <div className="flex gap-1">
                           <div className="w-2.5 h-2.5 rounded-full bg-orange-400"></div>
                           <div className="w-2.5 h-2.5 rounded-full bg-orange-400"></div>
                           <div className="w-2.5 h-2.5 rounded-full bg-orange-400"></div>
                           <div className="w-2.5 h-2.5 rounded-full bg-orange-400"></div>
                           <div className="w-2.5 h-2.5 rounded-full border border-orange-400 bg-transparent"></div>
                           <div className="w-3 h-3 flex items-center justify-center"><ChevronDown className="w-3 h-3 text-orange-600"/></div>
                        </div>
                     </div>
                  </div>
                  <div className="p-5 pt-0 mt-auto">
                     <div className="flex justify-end items-center gap-2 mb-4">
                        {basicPrice.discountLabel && (
                            <span className="text-xs font-bold text-orange-600 bg-orange-50 px-1.5 py-0.5 rounded">{basicPrice.discountLabel}</span>
                        )}
                        {basicPrice.original && (
                            <span className="text-xs text-slate-400 line-through">ETB {basicPrice.original.toLocaleString()}</span>
                        )}
                        <span className="text-xl font-bold text-slate-900">ETB {basicPrice.final.toLocaleString()}</span>
                     </div>
                     <button className="w-full py-3 bg-orange-100 hover:bg-orange-200 text-orange-800 font-bold rounded-xl transition-colors">
                        Buy Basic
                     </button>
                  </div>
                </div>

                {/* Premium Plan - Orange Themed */}
                <div onClick={() => handlePlanSelect('Premium')} className="bg-white rounded-2xl p-0 border-2 border-orange-200 hover:border-orange-500 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer overflow-hidden flex flex-col h-full relative">
                  <div className="p-4 bg-orange-50 border-b border-orange-100 flex justify-between items-center">
                    <h4 className="font-bold text-orange-800 text-lg flex items-center gap-2">
                        Premium <Sparkles className="w-4 h-4 fill-current text-yellow-500" />
                    </h4>
                  </div>
                  <div className="p-5 flex-1 space-y-4">
                     <div className="flex justify-between text-sm">
                        <span className="text-slate-500">Power-up</span>
                        <span className="font-bold text-orange-600">5x more clients</span>
                     </div>
                     <div className="flex justify-between text-sm border-t border-slate-50 pt-3">
                        <span className="text-slate-500">Listings in Property</span>
                        <span className="font-bold text-orange-600">Unlimited</span>
                     </div>
                     <div className="flex justify-between text-sm border-t border-slate-50 pt-3 items-center">
                        <span className="text-slate-500 text-orange-600">Features</span>
                        <div className="flex gap-1">
                           {[1,2,3,4,5].map(i => <div key={i} className="w-2.5 h-2.5 rounded-full bg-orange-500"></div>)}
                           <div className="w-3 h-3 flex items-center justify-center"><ChevronDown className="w-3 h-3 text-orange-600"/></div>
                        </div>
                     </div>
                  </div>
                  <div className="p-5 pt-0 mt-auto">
                     <div className="flex justify-end items-center gap-2 mb-4">
                        {premiumPrice.discountLabel && (
                             <span className="text-xs font-bold text-red-500 bg-red-50 px-1.5 py-0.5 rounded">{premiumPrice.discountLabel}</span>
                        )}
                        {premiumPrice.original && (
                             <span className="text-xs text-slate-400 line-through">ETB {premiumPrice.original.toLocaleString()}</span>
                        )}
                        <span className="text-xl font-bold text-slate-900">ETB {premiumPrice.final.toLocaleString()}</span>
                     </div>
                     <button className="w-full py-3 bg-orange-200 hover:bg-orange-300 text-orange-900 font-bold rounded-xl transition-colors shadow-sm">
                        Buy Premium <Sparkles className="w-3 h-3 inline ml-1" />
                     </button>
                  </div>
                </div>

                {/* VIP Plan - Dark Orange Themed */}
                 <div onClick={() => handlePlanSelect('VIP')} className="bg-orange-50/40 rounded-2xl p-0 border-2 border-orange-300 hover:border-orange-600 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer overflow-hidden flex flex-col h-full relative">
                  <div className="p-4 bg-orange-100/50 border-b border-orange-200 flex justify-between items-center">
                    <h4 className="font-bold text-orange-900 text-lg flex items-center gap-2">
                        VIP <Crown className="w-4 h-4 fill-current text-yellow-600" />
                    </h4>
                  </div>
                  <div className="p-5 flex-1 space-y-4">
                     <div className="flex justify-between text-sm">
                        <span className="text-slate-500">Power-up</span>
                        <span className="font-bold text-orange-700">7x more clients</span>
                     </div>
                     <div className="flex justify-between text-sm border-t border-orange-100 pt-3">
                        <span className="text-slate-500">Listings in Property</span>
                        <span className="font-bold text-orange-700">Unlimited</span>
                     </div>
                     <div className="flex justify-between text-sm border-t border-orange-100 pt-3 items-center">
                        <span className="text-slate-500 text-orange-700">Features</span>
                        <div className="flex gap-1">
                           {[1,2,3,4,5].map(i => <div key={i} className="w-2.5 h-2.5 rounded-full bg-orange-600"></div>)}
                           <div className="w-3 h-3 flex items-center justify-center"><ChevronDown className="w-3 h-3 text-orange-700"/></div>
                        </div>
                     </div>
                  </div>
                  <div className="p-5 pt-0 mt-auto">
                     <div className="flex justify-end items-center gap-2 mb-4">
                        {vipPrice.discountLabel && (
                             <span className="text-xs font-bold text-red-500 bg-red-50 px-1.5 py-0.5 rounded">{vipPrice.discountLabel}</span>
                        )}
                        {vipPrice.original && (
                             <span className="text-xs text-slate-400 line-through">ETB {vipPrice.original.toLocaleString()}</span>
                        )}
                        <span className="text-xl font-bold text-slate-900">ETB {vipPrice.final.toLocaleString()}</span>
                     </div>
                     <button className="w-full py-3 bg-gradient-to-r from-orange-600 to-orange-500 hover:to-orange-600 text-white font-bold rounded-xl transition-all shadow-md shadow-orange-500/20">
                        Buy VIP <Crown className="w-3 h-3 inline ml-1" />
                     </button>
                  </div>
                </div>

              </div>
            </div>
          )}

          {step === 'register' && (
            <div className="animate-in slide-in-from-right duration-300">
              <button onClick={() => setStep('plans')} className="text-sm text-slate-400 hover:text-slate-600 mb-4 flex items-center">← Back to Packages</button>
              <div className="text-center mb-8">
                <div className="inline-block px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-xs font-bold mb-4">Selected Package: {selectedPlan}</div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Create Seller Account</h3>
                <p className="text-slate-500 text-sm">Enter your business details to generate your unique Shop ID and start listing.</p>
              </div>

              <form onSubmit={handleRegister} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Business Name</label>
                  <input 
                    type="text" 
                    required
                    value={shopName}
                    onChange={(e) => setShopName(e.target.value)}
                    placeholder="e.g. Habesha Electronics"
                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all"
                  />
                </div>
                
                <button 
                  type="submit" 
                  disabled={isLoading || !shopName}
                  className="w-full py-4 bg-orange-600 hover:bg-orange-700 disabled:bg-slate-300 text-white font-bold rounded-xl shadow-lg transition-all flex items-center justify-center"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin mr-2" />
                      Generating ID...
                    </>
                  ) : (
                    'Generate Account'
                  )}
                </button>
              </form>
            </div>
          )}
          
          {step === 'list' && (
            <div className="animate-in slide-in-from-right duration-300">
              <div className="bg-orange-50 border border-orange-100 rounded-xl p-4 mb-6 flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-orange-600" />
                <div>
                  <p className="text-sm font-bold text-orange-800">Account Active ({selectedPlan})</p>
                  <p className="text-xs text-orange-700">
                    Shop ID: <span className="font-mono">{shopId}</span> • <span className="font-bold">{shopName}</span>
                  </p>
                </div>
              </div>

              <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center">
                <Package className="w-5 h-5 mr-2 text-orange-500" />
                Create First Listing
              </h3>

              <form onSubmit={handleListProduct} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Product Name</label>
                    <input 
                      type="text" 
                      required
                      value={productName}
                      onChange={(e) => setProductName(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg focus:border-orange-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Price ($)</label>
                    <input 
                      type="number" 
                      required
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg focus:border-orange-500 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Category</label>
                  <select 
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg focus:border-orange-500 outline-none"
                  >
                    <option>Electronics</option>
                    <option>Fashion</option>
                    <option>Home</option>
                    <option>Beauty</option>
                    <option>Groceries</option>
                  </select>
                </div>

                <div>
                   <label className="block text-xs font-semibold text-slate-500 uppercase mb-2">Product Image</label>
                   
                   <div className="flex flex-col gap-3">
                     {/* Image Preview & Action Area */}
                     <div 
                        onClick={() => fileInputRef.current?.click()}
                        className="relative w-full aspect-video rounded-xl border-2 border-dashed border-slate-300 hover:border-orange-500 hover:bg-orange-50 transition-all cursor-pointer flex flex-col items-center justify-center overflow-hidden group"
                     >
                        {imageUrl && imageUrl.startsWith('data:') ? (
                            <>
                                <img src={imageUrl} alt="Preview" className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                    <span className="text-white font-bold flex items-center gap-2"><Upload className="w-4 h-4"/> Change Photo</span>
                                </div>
                            </>
                        ) : (
                            <>
                                <div className="p-3 bg-slate-100 rounded-full mb-2 group-hover:bg-white group-hover:text-orange-500 transition-colors">
                                    {imageUrl ? <img src={imageUrl} className="w-full h-full object-cover rounded-full" /> : <Upload className="w-6 h-6 text-slate-400" />}
                                </div>
                                <p className="text-sm font-bold text-slate-600 group-hover:text-orange-600">Click to upload image</p>
                                <p className="text-xs text-slate-400">SVG, PNG, JPG or GIF (max. 2MB)</p>
                            </>
                        )}
                        <input 
                            type="file" 
                            ref={fileInputRef}
                            className="hidden"
                            accept="image/*"
                            onChange={handleImageUpload}
                        />
                     </div>

                     {/* URL Fallback */}
                     <div className="flex items-center gap-2">
                        <span className="text-xs text-slate-400 font-bold uppercase">OR</span>
                        <input 
                            type="text" 
                            value={imageUrl}
                            onChange={(e) => setImageUrl(e.target.value)}
                            placeholder="Paste image URL..."
                            className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none"
                        />
                     </div>
                   </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Description</label>
                  <textarea 
                    required
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={2}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg focus:border-orange-500 outline-none resize-none"
                  ></textarea>
                </div>

                <div className="flex gap-3 pt-2">
                   <button
                    type="button"
                    onClick={() => onClose()}
                    className="flex-1 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition-all"
                   >
                     Skip for Now
                   </button>
                   <button 
                    type="submit" 
                    className="flex-[2] py-3 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-xl shadow-lg transition-all"
                   >
                    Publish Offer
                   </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
    
    <PaymentModal 
      isOpen={isPaymentOpen}
      onClose={() => setIsPaymentOpen(false)}
      productName={`Seller Plan: ${pendingPlan?.name} (${billingCycle === '3months' ? '3 Months' : 'Monthly'})`}
      amount={pendingPlan?.price || 0}
      onSuccess={handlePaymentSuccess}
    />
    </>
  );
};

export default SellerModal;