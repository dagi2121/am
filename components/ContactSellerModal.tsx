
import React, { useState, useEffect } from 'react';
import { X, Send, MessageCircle, User, Mail, Loader2, CheckCircle } from 'lucide-react';
import { Product, DirectMessage } from '../types';
import { MessagesDB } from '../services/db';

interface ContactSellerModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product | null;
  userSession: { name: string; email: string; phone?: string } | null;
}

const ContactSellerModal: React.FC<ContactSellerModalProps> = ({
  isOpen,
  onClose,
  product,
  userSession
}) => {
  const [message, setMessage] = useState('');
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (isOpen && product) {
      // Reset state on open
      setMessage(`Hi, is "${product.name}" still available?`);
      setIsSuccess(false);
      setIsLoading(false);

      // Pre-fill user data if logged in
      if (userSession) {
        setName(userSession.name);
        setContact(userSession.email || userSession.phone || '');
      } else {
        setName('');
        setContact('');
      }
    }
  }, [isOpen, product, userSession]);

  if (!isOpen || !product) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || !name.trim() || !contact.trim()) return;

    setIsLoading(true);

    const newMessage: DirectMessage = {
      id: Date.now().toString(),
      productId: product.id,
      productName: product.name,
      productImage: product.image,
      sellerId: product.sellerId || 'system',
      buyerName: name,
      buyerContact: contact,
      content: message,
      timestamp: new Date().toISOString(),
      isRead: false
    };

    await MessagesDB.send(newMessage);
    
    setIsLoading(false);
    setIsSuccess(true);
    
    setTimeout(() => {
        onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[70] flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden relative flex flex-col">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-orange-600 to-orange-500 p-6 text-white flex justify-between items-start">
          <div className="flex items-center gap-3">
             <div className="p-2 bg-white/20 rounded-lg">
                <MessageCircle className="w-6 h-6" />
             </div>
             <div>
                <h3 className="font-bold text-lg">Contact Seller</h3>
                <p className="text-orange-100 text-xs">Send a direct message</p>
             </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1 hover:bg-white/20 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isSuccess ? (
             <div className="p-12 text-center animate-in zoom-in duration-300">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600 shadow-xl shadow-green-100">
                  <CheckCircle className="w-10 h-10" />
                </div>
                <h4 className="text-2xl font-bold text-slate-900 mb-2">Message Sent!</h4>
                <p className="text-slate-500">
                  The seller will receive your message instantly.
                </p>
             </div>
        ) : (
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
                {/* Product Summary */}
                <div className="flex items-center gap-3 bg-slate-50 p-3 rounded-xl border border-slate-100 mb-2">
                    <img src={product.image} alt={product.name} className="w-12 h-12 rounded-lg object-cover" />
                    <div className="min-w-0">
                        <p className="font-bold text-slate-800 text-sm truncate">{product.name}</p>
                        <p className="text-orange-600 text-xs font-bold">ETB {product.price.toLocaleString()}</p>
                    </div>
                </div>

                {!userSession && (
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Your Name</label>
                            <div className="relative">
                                <User className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                                <input 
                                    type="text" 
                                    required
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="w-full pl-9 pr-3 py-2 bg-white border border-slate-200 rounded-lg focus:border-orange-500 outline-none text-sm"
                                    placeholder="John"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Contact (Email/Phone)</label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                                <input 
                                    type="text" 
                                    required
                                    value={contact}
                                    onChange={(e) => setContact(e.target.value)}
                                    className="w-full pl-9 pr-3 py-2 bg-white border border-slate-200 rounded-lg focus:border-orange-500 outline-none text-sm"
                                    placeholder="Contact info"
                                />
                            </div>
                        </div>
                    </div>
                )}

                <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Message</label>
                    <textarea 
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        rows={5}
                        className="w-full p-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none text-slate-700 resize-none text-sm"
                        placeholder="Type your message here..."
                    ></textarea>
                </div>

                <button 
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-3 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-xl shadow-lg shadow-orange-600/20 transition-all flex items-center justify-center"
                >
                    {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : (
                        <>
                            <Send className="w-4 h-4 mr-2" />
                            Send Message
                        </>
                    )}
                </button>
            </form>
        )}
      </div>
    </div>
  );
};

export default ContactSellerModal;
