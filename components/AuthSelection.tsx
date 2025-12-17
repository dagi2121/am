import React, { useState } from 'react';
import { ShoppingBag, Store, CheckCircle, User, CreditCard } from 'lucide-react';

interface AuthSelectionProps {
  onContinue: (type: 'buyer' | 'seller') => void;
  onSignIn: () => void;
}

const AuthSelection: React.FC<AuthSelectionProps> = ({ onContinue, onSignIn }) => {
  const [selected, setSelected] = useState<'buyer' | 'seller' | null>(null);

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-4 animate-in fade-in duration-500">
      <div className="w-full max-w-4xl">
        <h1 className="text-3xl font-bold text-slate-900 text-center mb-16">Join as a buyer or seller</h1>
        
        <div className="flex flex-col md:flex-row gap-8 mb-12">
          {/* Buyer Card */}
          <div 
            onClick={() => setSelected('buyer')}
            className={`flex-1 relative cursor-pointer rounded-2xl border-2 p-8 flex flex-col items-center text-center transition-all duration-300 ${
              selected === 'buyer' 
                ? 'border-orange-500 bg-orange-50 shadow-xl scale-105' 
                : 'border-slate-100 hover:border-orange-200 hover:shadow-lg'
            }`}
          >
            <div className={`absolute top-4 right-4 transition-opacity duration-300 ${selected === 'buyer' ? 'opacity-100' : 'opacity-0'}`}>
              <CheckCircle className="w-6 h-6 text-orange-500 fill-orange-100" />
            </div>
            
            <div className="w-48 h-32 mb-8 bg-slate-50 rounded-xl flex items-center justify-center relative overflow-hidden group">
               <div className="absolute inset-0 bg-blue-500/5"></div>
               <ShoppingBag className="w-16 h-16 text-slate-900 z-10" />
               <div className="absolute top-2 left-2 w-full h-full opacity-50">
                  <User className="w-6 h-6 text-slate-300 absolute top-4 left-4" />
                  <CreditCard className="w-6 h-6 text-slate-300 absolute bottom-4 right-4" />
               </div>
            </div>
            
            <p className="font-bold text-slate-900 text-lg">I'm a buyer, shopping for products</p>
          </div>

          {/* Seller Card */}
          <div 
            onClick={() => setSelected('seller')}
            className={`flex-1 relative cursor-pointer rounded-2xl border-2 p-8 flex flex-col items-center text-center transition-all duration-300 ${
              selected === 'seller' 
                ? 'border-orange-500 bg-orange-50 shadow-xl scale-105' 
                : 'border-slate-100 hover:border-orange-200 hover:shadow-lg'
            }`}
          >
            <div className={`absolute top-4 right-4 transition-opacity duration-300 ${selected === 'seller' ? 'opacity-100' : 'opacity-0'}`}>
              <CheckCircle className="w-6 h-6 text-orange-500 fill-orange-100" />
            </div>
            
            <div className="w-48 h-32 mb-8 bg-slate-50 rounded-xl flex items-center justify-center relative overflow-hidden">
               <div className="absolute inset-0 bg-orange-500/5"></div>
               <Store className="w-16 h-16 text-slate-900 z-10" />
               <div className="absolute top-2 left-2 w-full h-full opacity-50">
                  <div className="w-16 h-16 border-2 border-slate-200 rounded-lg absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
               </div>
            </div>
            
            <p className="font-bold text-slate-900 text-lg">I'm a seller, offering products</p>
          </div>
        </div>

        <div className="flex flex-col items-center">
            <button
                onClick={() => selected && onContinue(selected)}
                disabled={!selected}
                className={`w-full max-w-sm py-4 rounded-xl font-bold text-lg transition-all mb-8 ${
                    selected 
                    ? 'bg-[#FCD34D] text-amber-900 hover:bg-[#FBBF24] shadow-lg hover:-translate-y-0.5' 
                    : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                }`}
            >
                Continue
            </button>

            <p className="text-slate-500 font-medium">
                Already have an account?{' '}
                <button onClick={onSignIn} className="text-orange-600 font-bold hover:text-orange-700 hover:underline transition-colors">
                Sign In
                </button>
            </p>
        </div>
      </div>
    </div>
  );
};

export default AuthSelection;