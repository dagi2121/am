
import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingBag, 
  BarChart3, 
  Settings, 
  LogOut, 
  Plus, 
  Trash2, 
  DollarSign, 
  Eye, 
  ArrowUpRight,
  Save,
  Loader2,
  Edit,
  X,
  Store,
  Mail,
  Phone,
  MessageSquare,
  Clock,
  User
} from 'lucide-react';
import { Product, DirectMessage } from '../types';
import { MessagesDB } from '../services/db';

interface SellerDashboardProps {
  sellerName: string;
  sellerId: string;
  products: Product[];
  onRemoveProduct: (id: string) => void;
  onUpdateProduct: (product: Product) => void;
  onAddProductClick: () => void;
  onLogout: () => void;
  onUpdateProfile: (name: string) => void;
}

const SellerDashboard: React.FC<SellerDashboardProps> = ({ 
  sellerName, 
  sellerId, 
  products, 
  onRemoveProduct, 
  onUpdateProduct,
  onAddProductClick, 
  onLogout,
  onUpdateProfile
}) => {
  const [activeTab, setActiveTab] = useState('overview');
  
  // Profile State
  const [nameInput, setNameInput] = useState(sellerName);
  const [bioInput, setBioInput] = useState('We provide authentic, high-quality Ethiopian products sourced directly from local artisans and farmers.');
  const [emailInput, setEmailInput] = useState(`contact@${sellerName.toLowerCase().replace(/[^a-z0-9]/g, '')}.com`);
  const [phoneInput, setPhoneInput] = useState('+251 911 234 567');
  const [isSaving, setIsSaving] = useState(false);
  
  // Edit Product State
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [editForm, setEditForm] = useState({
    name: '',
    price: '',
    stock: '',
    category: '',
    description: '',
    image: ''
  });

  // Messages State
  const [messages, setMessages] = useState<DirectMessage[]>([]);
  const [isLoadingMessages, setIsLoadingMessages] = useState(false);

  // Sync local state with prop
  useEffect(() => {
    setNameInput(sellerName);
  }, [sellerName]);

  // Load messages when tab is active
  useEffect(() => {
    if (activeTab === 'messages') {
        const loadMessages = async () => {
            setIsLoadingMessages(true);
            const msgs = await MessagesDB.getSellerMessages(sellerId);
            // Sort by newest
            setMessages(msgs.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()));
            setIsLoadingMessages(false);
        };
        loadMessages();
    }
  }, [activeTab, sellerId]);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    // Simulate API delay
    setTimeout(() => {
      onUpdateProfile(nameInput);
      // In a real app, we would save bio, email, and phone to the backend here
      setIsSaving(false);
    }, 800);
  };

  const handleEditClick = (product: Product) => {
    setEditingProduct(product);
    setEditForm({
      name: product.name,
      price: product.price.toString(),
      stock: (product.stock ?? 0).toString(),
      category: product.category,
      description: product.description,
      image: product.image
    });
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;

    const updated: Product = {
      ...editingProduct,
      name: editForm.name,
      price: parseFloat(editForm.price),
      stock: parseInt(editForm.stock) || 0,
      category: editForm.category,
      description: editForm.description,
      image: editForm.image
    };

    onUpdateProduct(updated);
    setEditingProduct(null);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  };

  // Filter products for this seller
  const myProducts = products.filter(p => p.sellerId === sellerId);
  const totalSales = myProducts.reduce((sum, p) => sum + (p.price * Math.floor(Math.random() * 20)), 0); // Mock sales
  const totalViews = myProducts.reduce((sum, p) => sum + Math.floor(Math.random() * 500), 0); // Mock views

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 fixed h-full hidden md:flex flex-col z-10">
        <div className="p-6 border-b border-slate-100">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 bg-orange-600 rounded-lg flex items-center justify-center text-white font-bold">
              {sellerName.charAt(0)}
            </div>
            <h2 className="font-bold text-slate-900 truncate" title={sellerName}>{sellerName}</h2>
          </div>
          <p className="text-xs text-slate-500 font-mono">ID: {sellerId}</p>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <button 
            onClick={() => setActiveTab('overview')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
              activeTab === 'overview' 
                ? 'bg-orange-600 text-white shadow-lg shadow-orange-600/20 font-bold' 
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 font-medium'
            }`}
          >
            <LayoutDashboard className="w-5 h-5" />
            <span>Overview</span>
          </button>
          
          <button 
            onClick={() => setActiveTab('products')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
              activeTab === 'products' 
                ? 'bg-orange-600 text-white shadow-lg shadow-orange-600/20 font-bold' 
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 font-medium'
            }`}
          >
            <Package className="w-5 h-5" />
            <span>My Products</span>
          </button>

          <button 
            onClick={() => setActiveTab('messages')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
              activeTab === 'messages' 
                ? 'bg-orange-600 text-white shadow-lg shadow-orange-600/20 font-bold' 
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 font-medium'
            }`}
          >
            <MessageSquare className="w-5 h-5" />
            <span>Messages</span>
          </button>

          <button 
            onClick={() => setActiveTab('orders')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
              activeTab === 'orders' 
                ? 'bg-orange-600 text-white shadow-lg shadow-orange-600/20 font-bold' 
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 font-medium'
            }`}
          >
            <ShoppingBag className="w-5 h-5" />
            <span>Orders</span>
          </button>

          <button 
            onClick={() => setActiveTab('analytics')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
              activeTab === 'analytics' 
                ? 'bg-orange-600 text-white shadow-lg shadow-orange-600/20 font-bold' 
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 font-medium'
            }`}
          >
            <BarChart3 className="w-5 h-5" />
            <span>Analytics</span>
          </button>

          <button 
            onClick={() => setActiveTab('settings')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
              activeTab === 'settings' 
                ? 'bg-orange-600 text-white shadow-lg shadow-orange-600/20 font-bold' 
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 font-medium'
            }`}
          >
            <Settings className="w-5 h-5" />
            <span>Store Settings</span>
          </button>
        </nav>

        <div className="p-4 border-t border-slate-100">
          <button 
            onClick={onLogout}
            className="w-full flex items-center space-x-3 px-4 py-3 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors font-medium"
          >
            <LogOut className="w-5 h-5" />
            <span>Log Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 p-8">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              {activeTab === 'overview' && 'Seller Dashboard'}
              {activeTab === 'products' && 'Product Manager'}
              {activeTab === 'settings' && 'Store Settings'}
              {activeTab === 'messages' && 'Inbox'}
              {activeTab === 'orders' && 'Order Management'}
              {activeTab === 'analytics' && 'Performance Analytics'}
            </h1>
            <p className="text-slate-500 text-sm">Welcome back to <span className="font-bold text-slate-800">{sellerName}</span>.</p>
          </div>
          <button 
            onClick={onAddProductClick}
            className="flex items-center px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold shadow-lg shadow-slate-900/10 transition-all transform hover:-translate-y-0.5"
          >
            <Plus className="w-5 h-5 mr-2" />
            Add New Listing
          </button>
        </header>

        {activeTab === 'messages' && (
             <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500 min-h-[500px]">
                <div className="p-6 border-b border-slate-100 bg-slate-50/50">
                    <h3 className="font-bold text-lg text-slate-900">Customer Messages</h3>
                </div>
                
                {isLoadingMessages ? (
                    <div className="p-12 text-center">
                        <Loader2 className="w-8 h-8 text-orange-500 animate-spin mx-auto mb-2" />
                        <p className="text-slate-500">Loading inbox...</p>
                    </div>
                ) : messages.length === 0 ? (
                    <div className="p-20 text-center flex flex-col items-center justify-center">
                        <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4 text-slate-400">
                             <MessageSquare className="w-8 h-8" />
                        </div>
                        <h4 className="text-lg font-bold text-slate-900">No messages yet</h4>
                        <p className="text-slate-500">When customers contact you, messages will appear here.</p>
                    </div>
                ) : (
                    <div className="divide-y divide-slate-100">
                        {messages.map((msg) => (
                            <div key={msg.id} className="p-6 hover:bg-slate-50 transition-colors cursor-pointer group">
                                <div className="flex justify-between items-start mb-2">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center font-bold">
                                            {msg.buyerName.charAt(0).toUpperCase()}
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-slate-900 text-sm">{msg.buyerName}</h4>
                                            <p className="text-xs text-slate-500">{msg.buyerContact}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center text-xs text-slate-400 gap-1">
                                        <Clock className="w-3 h-3" />
                                        {formatDate(msg.timestamp)}
                                    </div>
                                </div>
                                
                                <div className="ml-13 pl-13">
                                    <div className="flex items-center gap-2 mb-2 p-2 bg-slate-50 rounded-lg border border-slate-100 w-fit">
                                        <img src={msg.productImage} alt="" className="w-8 h-8 rounded object-cover" />
                                        <span className="text-xs font-bold text-slate-700">Ref: {msg.productName}</span>
                                    </div>
                                    <p className="text-slate-600 text-sm leading-relaxed">{msg.content}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
             </div>
        )}

        {activeTab === 'overview' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-orange-500/5 rounded-full -mr-6 -mt-6"></div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-orange-100 rounded-lg text-orange-600">
                    <DollarSign className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-full flex items-center">
                    <ArrowUpRight className="w-3 h-3 mr-1" /> 12%
                  </span>
                </div>
                <h3 className="text-3xl font-bold text-slate-900">${totalSales.toFixed(2)}</h3>
                <p className="text-sm text-slate-500 mt-1">Total Earnings</p>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-full -mr-6 -mt-6"></div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                    <Package className="w-6 h-6" />
                  </div>
                </div>
                <h3 className="text-3xl font-bold text-slate-900">{myProducts.length}</h3>
                <p className="text-sm text-slate-500 mt-1">Active Listings</p>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/5 rounded-full -mr-6 -mt-6"></div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-purple-100 rounded-lg text-purple-600">
                    <Eye className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-full flex items-center">
                    <ArrowUpRight className="w-3 h-3 mr-1" /> 5%
                  </span>
                </div>
                <h3 className="text-3xl font-bold text-slate-900">{totalViews.toLocaleString()}</h3>
                <p className="text-sm text-slate-500 mt-1">Total Views</p>
              </div>
            </div>

            {/* Recent Items Preview */}
            <div className="bg-white rounded-2xl border border-slate-100 p-6">
              <h3 className="font-bold text-lg text-slate-900 mb-6">Recent Activity</h3>
              {myProducts.length === 0 ? (
                <div className="text-center py-12 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                  <Package className="w-10 h-10 text-slate-300 mx-auto mb-3" />
                  <p className="text-slate-500">You haven't listed any products yet.</p>
                  <button onClick={onAddProductClick} className="text-orange-600 font-bold text-sm mt-2 hover:underline">Create your first listing</button>
                </div>
              ) : (
                <div className="space-y-4">
                  {myProducts.slice(0, 3).map(product => (
                    <div key={product.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-white rounded-lg overflow-hidden border border-slate-200">
                          <img src={product.image} alt="" className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-900">{product.name}</h4>
                          <p className="text-xs text-slate-500">Listed just now</p>
                        </div>
                      </div>
                      <span className="font-bold text-slate-900">${product.price.toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'products' && (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden animate-in fade-in duration-300">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-bold tracking-wider">
                  <tr>
                    <th className="p-4 pl-6">Product Details</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Price</th>
                    <th className="p-4">Stock</th>
                    <th className="p-4">Rating</th>
                    <th className="p-4 text-right pr-6">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {myProducts.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="p-12 text-center text-slate-500">
                        No products found in your inventory.
                      </td>
                    </tr>
                  ) : (
                    myProducts.map(product => (
                      <tr key={product.id} className="hover:bg-slate-50 transition-colors">
                        <td className="p-4 pl-6">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-lg bg-slate-100 overflow-hidden border border-slate-200">
                              <img src={product.image} alt="" className="w-full h-full object-cover" />
                            </div>
                            <div>
                              <p className="font-bold text-slate-900 text-sm">{product.name}</p>
                              <p className="text-xs text-slate-400 truncate max-w-[200px]">{product.description.substring(0, 30)}...</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-4">
                          <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 text-xs font-bold border border-slate-200">
                            {product.category}
                          </span>
                        </td>
                        <td className="p-4 font-bold text-slate-900">${product.price.toFixed(2)}</td>
                        <td className="p-4 text-sm font-medium text-slate-600">
                          <span className={`px-2 py-0.5 rounded-md text-xs font-bold ${
                            (product.stock ?? 0) === 0 ? 'bg-red-100 text-red-600' :
                            (product.stock ?? 0) < 10 ? 'bg-orange-100 text-orange-600' : 
                            'bg-green-100 text-green-600'
                          }`}>
                            {product.stock ?? 0}
                          </span>
                        </td>
                        <td className="p-4 text-sm font-medium text-slate-600">
                          <span className="text-yellow-500">★</span> {product.rating} <span className="text-slate-400 text-xs">({product.reviews})</span>
                        </td>
                        <td className="p-4 pr-6 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button 
                              onClick={() => handleEditClick(product)}
                              className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                              title="Edit Product"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button 
                              onClick={() => onRemoveProduct(product.id)}
                              className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                              title="Delete Product"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="max-w-2xl bg-white rounded-2xl shadow-sm border border-slate-100 p-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
             <div className="flex items-center gap-4 mb-6">
               <div className="p-3 bg-slate-100 rounded-full">
                  <Settings className="w-6 h-6 text-slate-600" />
               </div>
               <div>
                 <h3 className="text-xl font-bold text-slate-900">Store Settings</h3>
                 <p className="text-slate-500 text-sm">Manage your public profile and preferences.</p>
               </div>
             </div>
             
             <form onSubmit={handleSaveProfile} className="space-y-6">
                <div>
                   <label className="block text-sm font-bold text-slate-700 mb-2">Shop Name</label>
                   <div className="relative">
                     <input 
                       type="text" 
                       value={nameInput}
                       onChange={(e) => setNameInput(e.target.value)}
                       className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all font-medium text-slate-800"
                       placeholder="e.g. Addis Crafts"
                     />
                     <Store className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                   </div>
                   <p className="text-xs text-slate-400 mt-2">This is the name visible to customers on your product pages.</p>
                </div>

                <div>
                   <label className="block text-sm font-bold text-slate-700 mb-2">Store Description / Bio</label>
                   <textarea 
                     rows={3}
                     value={bioInput}
                     onChange={(e) => setBioInput(e.target.value)}
                     className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all font-medium text-slate-800 resize-none"
                     placeholder="Tell customers about your shop..."
                   />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div>
                     <label className="block text-sm font-bold text-slate-700 mb-2">Contact Email</label>
                     <div className="relative">
                       <input 
                         type="email" 
                         value={emailInput}
                         onChange={(e) => setEmailInput(e.target.value)}
                         className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all font-medium text-slate-800"
                         placeholder="contact@example.com"
                       />
                       <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                     </div>
                   </div>

                   <div>
                     <label className="block text-sm font-bold text-slate-700 mb-2">Phone Number</label>
                     <div className="relative">
                       <input 
                         type="tel" 
                         value={phoneInput}
                         onChange={(e) => setPhoneInput(e.target.value)}
                         className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all font-medium text-slate-800"
                         placeholder="+251 ..."
                       />
                       <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                     </div>
                   </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-2">
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Shop ID</label>
                      <input 
                        type="text" 
                        value={sellerId}
                        disabled
                        className="w-full px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl text-slate-500 cursor-not-allowed font-mono text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Plan Type</label>
                      <div className="w-full px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl text-slate-500 flex justify-between items-center">
                        <span>Free Starter</span>
                        <span className="text-xs bg-slate-200 px-2 py-1 rounded">Upgrade</span>
                      </div>
                    </div>
                </div>

                <div className="pt-6 border-t border-slate-100 flex justify-end">
                   <button 
                     type="submit" 
                     disabled={isSaving || !nameInput.trim()}
                     className="px-8 py-3 bg-slate-900 hover:bg-slate-800 disabled:opacity-70 text-white font-bold rounded-xl shadow-lg transition-all flex items-center"
                   >
                     {isSaving ? (
                        <>
                           <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                           Saving...
                        </>
                     ) : (
                        <>
                           <Save className="w-4 h-4 mr-2" />
                           Save Changes
                        </>
                     )}
                   </button>
                </div>
             </form>
          </div>
        )}
        
        {/* Placeholder for other tabs */}
        {['orders', 'analytics'].includes(activeTab) && (
             <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-slate-100 animate-in fade-in duration-300">
               <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
                 {activeTab === 'orders' ? <ShoppingBag className="w-10 h-10 text-slate-400" /> : <BarChart3 className="w-10 h-10 text-slate-400" />}
               </div>
               <h3 className="text-2xl font-bold text-slate-900 mb-2">Coming Soon</h3>
               <p className="text-slate-500 max-w-md mx-auto">
                 The {activeTab === 'orders' ? 'Orders' : 'Analytics'} module is currently under development. Stay tuned for updates!
               </p>
             </div>
        )}
      </main>

      {/* Edit Product Modal */}
      {editingProduct && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl animate-in fade-in zoom-in duration-200 overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <h3 className="font-bold text-lg text-slate-900">Edit Product</h3>
              <button onClick={() => setEditingProduct(null)} className="p-1 hover:bg-slate-200 rounded-full transition-colors">
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>
            
            <form onSubmit={handleSaveEdit} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Product Name</label>
                <input 
                  type="text" 
                  value={editForm.name}
                  onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg focus:border-orange-500 outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Price ($)</label>
                  <input 
                    type="number" 
                    value={editForm.price}
                    onChange={(e) => setEditForm({...editForm, price: e.target.value})}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg focus:border-orange-500 outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Stock</label>
                  <input 
                    type="number" 
                    value={editForm.stock}
                    onChange={(e) => setEditForm({...editForm, stock: e.target.value})}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg focus:border-orange-500 outline-none"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Category</label>
                  <select 
                    value={editForm.category}
                    onChange={(e) => setEditForm({...editForm, category: e.target.value})}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg focus:border-orange-500 outline-none"
                  >
                    <option>Electronics</option>
                    <option>Fashion</option>
                    <option>Home</option>
                    <option>Beauty</option>
                    <option>Groceries</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Image URL</label>
                <input 
                  type="text" 
                  value={editForm.image}
                  onChange={(e) => setEditForm({...editForm, image: e.target.value})}
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg focus:border-orange-500 outline-none text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Description</label>
                <textarea 
                  value={editForm.description}
                  onChange={(e) => setEditForm({...editForm, description: e.target.value})}
                  rows={4}
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg focus:border-orange-500 outline-none resize-none"
                  required
                ></textarea>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setEditingProduct(null)}
                  className="flex-1 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition-all"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="flex-[2] py-3 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-xl shadow-lg transition-all flex items-center justify-center"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default SellerDashboard;
