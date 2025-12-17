import React, { useState } from 'react';
import { X, Smartphone, CheckCircle, Loader2, ShieldCheck } from 'lucide-react';

interface TelebirrPaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  productName: string;
  amount: number;
  onSuccess: () => void;
}

const TelebirrPaymentModal: React.FC<TelebirrPaymentModalProps> = ({
  isOpen,
  onClose,
  productName,
  amount,
  onSuccess
}) => {
  const [step, setStep] = useState<'input' | 'processing' | 'success'>('input');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation for Ethio Telecom numbers
    // Usually starts with 09 or 2519
    const cleanPhone = phone.replace(/\D/g, '');
    if (cleanPhone.length < 9) {
      setError('Please enter a valid Telebirr number');
      return;
    }

    setError('');
    setStep('processing');

    // Simulate USSD/App Push delay
    setTimeout(() => {
      setStep('success');
      // Auto close after success
      setTimeout(() => {
        onSuccess();
        onClose();
        // Reset state after closing
        setTimeout(() => {
            setStep('input');
            setPhone('');
        }, 500);
      }, 2000);
    }, 3000);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[60] flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden relative">
        
        {/* Header */}
        <div className="bg-[#40A9FF] p-6 text-white flex justify-between items-start relative overflow-hidden">
          {/* Decorative Circles simulating Telebirr branding feel */}
          <div className="absolute top-[-20px] left-[-20px] w-24 h-24 rounded-full bg-white/20"></div>
          <div className="absolute bottom-[-10px] right-[-10px] w-16 h-16 rounded-full bg-white/10"></div>
          
          <div className="relative z-10">
            <h3 className="font-bold text-xl">Telebirr Payment</h3>
            <p className="text-blue-100 text-sm">Secure Mobile Money Transfer</p>
          </div>
          <button 
            onClick={onClose}
            className="relative z-10 p-1 bg-white/20 hover:bg-white/30 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-8">
          {/* Product Summary */}
          <div className="flex justify-between items-center mb-8 border-b border-slate-100 pb-4">
            <div>
                <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Item</p>
                <p className="font-medium text-slate-700 truncate max-w-[180px]">{productName}</p>
            </div>
            <div className="text-right">
                <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Amount</p>
                <p className="font-bold text-xl text-slate-900">ETB {amount.toLocaleString()}</p>
            </div>
          </div>

          {step === 'input' && (
            <form onSubmit={handlePay} className="animate-in slide-in-from-right duration-300">
              <div className="mb-6">
                <label className="block text-sm font-bold text-slate-700 mb-2">Mobile Number</label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center">
                    <Smartphone className="w-5 h-5 text-slate-400" />
                    <span className="ml-2 text-slate-400 font-medium border-r border-slate-200 pr-2 mr-2">+251</span>
                  </div>
                  <input 
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="911 234 567"
                    className="w-full pl-28 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#40A9FF] focus:border-[#40A9FF] outline-none font-bold text-lg text-slate-800 tracking-wide"
                    autoFocus
                  />
                </div>
                {error && <p className="text-red-500 text-xs mt-2 font-medium">{error}</p>}
                <p className="text-xs text-slate-400 mt-3 leading-relaxed">
                  Enter your Ethio Telecom number. You will receive a USSD prompt or App notification to authorize the payment.
                </p>
              </div>

              <button 
                type="submit"
                disabled={!phone}
                className="w-full py-4 bg-[#40A9FF] hover:bg-blue-500 text-white font-bold text-lg rounded-xl shadow-lg shadow-blue-500/20 transition-all flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Pay Now
              </button>
              
              <div className="mt-4 flex items-center justify-center gap-2 text-slate-400 text-xs">
                <ShieldCheck className="w-4 h-4" />
                <span>Protected by Ethio Telecom Secure Gateway</span>
              </div>
            </form>
          )}

          {step === 'processing' && (
            <div className="text-center py-8 animate-in zoom-in duration-300">
              <div className="relative mx-auto w-20 h-20 mb-6">
                <div className="absolute inset-0 rounded-full border-4 border-slate-100"></div>
                <div className="absolute inset-0 rounded-full border-4 border-[#40A9FF] border-t-transparent animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                   <Smartphone className="w-8 h-8 text-[#40A9FF] animate-pulse" />
                </div>
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-2">Check your phone</h4>
              <p className="text-slate-500 mb-6">
                We've sent a payment request to <br/>
                <span className="font-bold text-slate-800">+251 {phone}</span>
              </p>
              <div className="inline-block px-4 py-2 bg-yellow-50 text-yellow-700 text-xs font-bold rounded-lg border border-yellow-100">
                Waiting for authorization...
              </div>
            </div>
          )}

          {step === 'success' && (
            <div className="text-center py-8 animate-in zoom-in duration-300">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600">
                <CheckCircle className="w-10 h-10" />
              </div>
              <h4 className="text-2xl font-bold text-slate-900 mb-2">Payment Successful!</h4>
              <p className="text-slate-500">
                Your transaction ID: <span className="font-mono text-slate-800">TX-{Math.floor(Math.random() * 1000000)}</span>
              </p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default TelebirrPaymentModal;