import React, { useState } from 'react';
import { X, Smartphone, CheckCircle, CreditCard, Wallet, ShieldCheck, ChevronRight, ArrowLeft, Loader2 } from 'lucide-react';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  productName: string;
  amount: number;
  onSuccess: () => void;
}

type PaymentMethod = 'telebirr' | 'chapa' | 'arifpay';

const PaymentModal: React.FC<PaymentModalProps> = ({
  isOpen,
  onClose,
  productName,
  amount,
  onSuccess
}) => {
  const [step, setStep] = useState<'selection' | 'input' | 'processing' | 'success'>('selection');
  const [method, setMethod] = useState<PaymentMethod | null>(null);
  
  // Form States
  const [phone, setPhone] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCVC, setCardCVC] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleMethodSelect = (selectedMethod: PaymentMethod) => {
    setMethod(selectedMethod);
    setStep('input');
    setError('');
    setPhone('');
    setCardNumber('');
    setCardExpiry('');
    setCardCVC('');
  };

  const handleBack = () => {
    setStep('selection');
    setMethod(null);
  };

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Mock Validation
    if (method === 'telebirr' || method === 'arifpay') {
        if (phone.length < 9) {
            setError('Please enter a valid phone number');
            return;
        }
    } else if (method === 'chapa') {
        if (cardNumber.length < 12) {
            setError('Please enter a valid card number');
            return;
        }
    }

    setStep('processing');

    // Simulate Processing Delay
    setTimeout(() => {
      setStep('success');
      // Auto close after success
      setTimeout(() => {
        onSuccess();
        onClose();
        // Reset state
        setTimeout(() => {
            setStep('selection');
            setMethod(null);
        }, 500);
      }, 2000);
    }, 3000);
  };

  const getMethodConfig = () => {
    switch(method) {
        case 'telebirr':
            return {
                name: 'Telebirr',
                color: 'bg-[#40A9FF]',
                textColor: 'text-[#40A9FF]',
                icon: Smartphone,
                description: 'Ethio Telecom Mobile Money'
            };
        case 'chapa':
            return {
                name: 'Chapa',
                color: 'bg-[#00C853]',
                textColor: 'text-[#00C853]',
                icon: CreditCard,
                description: 'Secure Card Payment'
            };
        case 'arifpay':
            return {
                name: 'ArifPay',
                color: 'bg-[#1E88E5]',
                textColor: 'text-[#1E88E5]',
                icon: Wallet,
                description: 'Wallet & Banking System'
            };
        default:
            return { name: 'Payment', color: 'bg-slate-900', textColor: 'text-slate-900', icon: CreditCard, description: '' };
    }
  };

  const config = getMethodConfig();
  const headerColor = method ? config.color : 'bg-slate-900';

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[60] flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden relative min-h-[500px] flex flex-col">
        
        {/* Header */}
        <div className={`${headerColor} p-6 text-white flex justify-between items-start relative overflow-hidden transition-colors duration-300`}>
          <div className="absolute top-[-20px] left-[-20px] w-24 h-24 rounded-full bg-white/10"></div>
          <div className="absolute bottom-[-10px] right-[-10px] w-16 h-16 rounded-full bg-white/10"></div>
          
          <div className="relative z-10">
            <h3 className="font-bold text-xl flex items-center gap-2">
                {step !== 'selection' && step !== 'success' && (
                    <button onClick={handleBack} className="mr-1 hover:bg-white/20 p-1 rounded-full transition-colors">
                        <ArrowLeft className="w-5 h-5" />
                    </button>
                )}
                {step === 'selection' ? 'Select Payment' : config.name}
            </h3>
            <p className="text-white/80 text-sm">{step === 'selection' ? 'Choose your preferred method' : config.description}</p>
          </div>
          <button 
            onClick={onClose}
            className="relative z-10 p-1 bg-white/20 hover:bg-white/30 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-8 flex-1 flex flex-col">
          {/* Product Summary */}
          <div className="flex justify-between items-center mb-6 border-b border-slate-100 pb-4">
            <div>
                <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Item</p>
                <p className="font-medium text-slate-700 truncate max-w-[180px]">{productName}</p>
            </div>
            <div className="text-right">
                <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Total</p>
                <p className="font-bold text-xl text-slate-900">ETB {amount.toLocaleString()}</p>
            </div>
          </div>

          {step === 'selection' && (
            <div className="space-y-4 animate-in slide-in-from-right duration-300">
               <button 
                 onClick={() => handleMethodSelect('telebirr')}
                 className="w-full bg-white border border-slate-200 p-4 rounded-xl flex items-center justify-between hover:border-[#40A9FF] hover:shadow-md transition-all group"
               >
                  <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-[#E6F7FF] flex items-center justify-center text-[#40A9FF] group-hover:scale-110 transition-transform">
                          <Smartphone className="w-6 h-6" />
                      </div>
                      <div className="text-left">
                          <span className="block font-bold text-slate-800">Telebirr</span>
                          <span className="text-xs text-slate-500">Mobile Money</span>
                      </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-[#40A9FF]" />
               </button>

               <button 
                 onClick={() => handleMethodSelect('chapa')}
                 className="w-full bg-white border border-slate-200 p-4 rounded-xl flex items-center justify-between hover:border-[#00C853] hover:shadow-md transition-all group"
               >
                  <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-[#E6FFFA] flex items-center justify-center text-[#00C853] group-hover:scale-110 transition-transform">
                          <CreditCard className="w-6 h-6" />
                      </div>
                      <div className="text-left">
                          <span className="block font-bold text-slate-800">Chapa</span>
                          <span className="text-xs text-slate-500">Credit / Debit Cards</span>
                      </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-[#00C853]" />
               </button>

               <button 
                 onClick={() => handleMethodSelect('arifpay')}
                 className="w-full bg-white border border-slate-200 p-4 rounded-xl flex items-center justify-between hover:border-[#1E88E5] hover:shadow-md transition-all group"
               >
                  <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-[#E3F2FD] flex items-center justify-center text-[#1E88E5] group-hover:scale-110 transition-transform">
                          <Wallet className="w-6 h-6" />
                      </div>
                      <div className="text-left">
                          <span className="block font-bold text-slate-800">ArifPay</span>
                          <span className="text-xs text-slate-500">Wallet & Banking</span>
                      </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-[#1E88E5]" />
               </button>
            </div>
          )}

          {step === 'input' && (
            <form onSubmit={handlePay} className="animate-in slide-in-from-right duration-300 flex-1 flex flex-col">
              
              {/* Telebirr & ArifPay Input */}
              {(method === 'telebirr' || method === 'arifpay') && (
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
                        className={`w-full pl-28 pr-4 py-4 bg-slate-50 border rounded-xl focus:ring-2 outline-none font-bold text-lg text-slate-800 tracking-wide focus:ring-${method === 'telebirr' ? 'blue' : 'blue'}-400 focus:border-${method === 'telebirr' ? 'blue' : 'blue'}-400 border-slate-200`}
                        autoFocus
                    />
                    </div>
                    <p className="text-xs text-slate-400 mt-3 leading-relaxed">
                       Enter your registered number. You will receive a notification to authorize the payment.
                    </p>
                  </div>
              )}

              {/* Chapa Card Input */}
              {method === 'chapa' && (
                  <div className="space-y-4 mb-6">
                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">Card Number</label>
                        <div className="relative">
                            <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                            <input 
                                type="text"
                                value={cardNumber}
                                onChange={(e) => setCardNumber(e.target.value)}
                                placeholder="0000 0000 0000 0000"
                                className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-green-400 focus:border-green-400 outline-none font-mono"
                            />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Expiry</label>
                            <input 
                                type="text"
                                value={cardExpiry}
                                onChange={(e) => setCardExpiry(e.target.value)}
                                placeholder="MM/YY"
                                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-green-400 focus:border-green-400 outline-none text-center"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">CVC</label>
                            <input 
                                type="text"
                                value={cardCVC}
                                onChange={(e) => setCardCVC(e.target.value)}
                                placeholder="123"
                                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-green-400 focus:border-green-400 outline-none text-center"
                            />
                          </div>
                      </div>
                  </div>
              )}

              {error && <p className="text-red-500 text-sm mb-4 font-medium text-center bg-red-50 p-2 rounded-lg">{error}</p>}

              <div className="mt-auto">
                <button 
                    type="submit"
                    className={`w-full py-4 text-white font-bold text-lg rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 ${config.color} hover:brightness-110 hover:-translate-y-0.5`}
                >
                    Pay ETB {amount.toLocaleString()}
                </button>
                
                <div className="mt-4 flex items-center justify-center gap-2 text-slate-400 text-xs">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Secured by {config.name} Gateway</span>
                </div>
              </div>
            </form>
          )}

          {step === 'processing' && (
            <div className="text-center py-8 animate-in zoom-in duration-300 flex-1 flex flex-col justify-center">
              <div className="relative mx-auto w-24 h-24 mb-6">
                <div className="absolute inset-0 rounded-full border-4 border-slate-100"></div>
                <div className={`absolute inset-0 rounded-full border-4 border-t-transparent animate-spin border-${method === 'chapa' ? 'green' : 'blue'}-500`}></div>
                <div className="absolute inset-0 flex items-center justify-center">
                   <config.icon className={`w-10 h-10 ${config.textColor} animate-pulse`} />
                </div>
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-2">Processing Payment...</h4>
              <p className="text-slate-500 mb-6">
                Please wait while we communicate with <br/>
                <span className={`font-bold ${config.textColor}`}>{config.name}</span>
              </p>
              {method !== 'chapa' && (
                <div className="inline-block px-4 py-2 bg-slate-100 text-slate-600 text-xs font-bold rounded-lg border border-slate-200">
                    Check your phone for approval
                </div>
              )}
            </div>
          )}

          {step === 'success' && (
            <div className="text-center py-8 animate-in zoom-in duration-300 flex-1 flex flex-col justify-center">
              <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600 shadow-xl shadow-green-100">
                <CheckCircle className="w-12 h-12" />
              </div>
              <h4 className="text-3xl font-bold text-slate-900 mb-2">Success!</h4>
              <p className="text-slate-500">
                Your payment was processed successfully.
              </p>
              <div className="mt-6 bg-slate-50 p-4 rounded-xl border border-slate-100">
                 <p className="text-xs text-slate-400 uppercase font-bold tracking-wider mb-1">Transaction ID</p>
                 <p className="font-mono text-slate-800 font-medium">TX-{Math.floor(Math.random() * 10000000)}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;