import React, { useState } from 'react';
import { Eye, EyeOff, CheckSquare, Square, Facebook, ArrowLeft } from 'lucide-react';

interface BuyerLoginProps {
  onLogin: () => void;
  onSignUpClick: () => void;
  onGoogleClick?: () => void;
}

const BuyerLogin: React.FC<BuyerLoginProps> = ({ onLogin, onSignUpClick, onGoogleClick }) => {
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
  };

  return (
    <div className="min-h-screen flex bg-white animate-in fade-in duration-500">
      {/* Left Side - Illustration */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#f8f9fa] items-center justify-center relative overflow-hidden">
         <div className="relative w-3/4 h-3/4 flex items-center justify-center">
            {/* Abstract representation of the screenshot illustration */}
            <div className="relative z-10 transform scale-110">
                 <img 
                    src="https://img.freepik.com/free-vector/ecommerce-web-page-concept-illustration_114360-8204.jpg" 
                    alt="Shopping Illustration" 
                    className="max-w-full h-auto object-contain mix-blend-multiply opacity-90"
                    // Fallback to a clean placeholder
                    onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?q=80&w=1000&auto=format&fit=crop';
                        (e.target as HTMLImageElement).className = "w-full h-full object-cover rounded-2xl shadow-2xl";
                    }}
                 />
            </div>
            {/* Floating Elements mimicking screenshot */}
            <div className="absolute top-10 right-10 bg-white p-4 rounded-xl shadow-lg animate-bounce duration-[3000ms]">
                <span className="text-2xl font-bold text-slate-300">ETB</span>
            </div>
            <div className="absolute bottom-20 left-10 bg-slate-800 text-white px-6 py-2 rounded-lg shadow-xl">
                ADD TO CART
            </div>
         </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 lg:p-24">
        <div className="max-w-md w-full space-y-8">
          
          <div className="space-y-2">
             {showEmailForm && (
                 <button 
                    onClick={() => setShowEmailForm(false)} 
                    className="text-slate-400 hover:text-slate-600 mb-2 flex items-center gap-1 text-sm font-medium transition-colors"
                 >
                    <ArrowLeft className="w-4 h-4" /> Back to options
                 </button>
             )}
             <h2 className="text-3xl font-bold text-slate-900">Sign in</h2>
             {!showEmailForm && <p className="text-slate-500">Select a login method to continue</p>}
          </div>

          {!showEmailForm ? (
            // --- SELECTION VIEW (Based on screenshot) ---
            <div className="space-y-6 pt-4">
                <div className="flex gap-4">
                    {/* Google */}
                    <button 
                        onClick={onGoogleClick}
                        className="flex-1 py-3 px-4 border border-slate-200 rounded-xl flex items-center justify-center gap-2 hover:bg-slate-50 transition-colors font-semibold text-slate-700"
                    >
                        <svg className="w-5 h-5" viewBox="0 0 24 24">
                            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.84z" fill="#FBBC05"/>
                            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                        </svg>
                        Google
                    </button>
                    {/* Facebook */}
                    <button className="flex-1 py-3 px-4 bg-[#3b5998] hover:bg-[#2d4373] text-white rounded-xl flex items-center justify-center gap-2 transition-colors font-semibold">
                        <Facebook className="w-5 h-5 fill-current" />
                        Facebook
                    </button>
                </div>

                <div className="relative flex py-2 items-center">
                    <div className="flex-grow border-t border-slate-100"></div>
                </div>

                <button 
                    onClick={() => setShowEmailForm(true)}
                    className="w-full py-4 bg-orange-600 hover:bg-orange-700 text-white font-bold text-lg rounded-xl shadow-lg shadow-orange-600/20 transition-all active:scale-[0.98]"
                >
                    E-mail or phone
                </button>

                <div className="text-center space-y-6 mt-8">
                    <p className="text-slate-500">
                        Don't have an account?{' '}
                        <button onClick={onSignUpClick} className="text-orange-600 font-bold hover:underline">
                            Registration
                        </button>
                    </p>
                    <p className="text-xs text-slate-400 max-w-xs mx-auto">
                        By continuing you agree to the <a href="#" className="underline hover:text-slate-600">Policy and Rules</a>
                    </p>
                </div>
            </div>
          ) : (
            // --- FORM VIEW ---
            <form onSubmit={handleSubmit} className="space-y-6 animate-in slide-in-from-right duration-300">
                <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Email or Phone <span className="text-red-500">*</span></label>
                <input 
                    type="text" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="example@gmail.com or 0912345678"
                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-400 focus:border-orange-400 outline-none text-slate-700 transition-all placeholder:text-slate-300"
                    required
                />
                </div>

                <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Password <span className="text-red-500">*</span></label>
                <div className="relative">
                    <input 
                    type={showPassword ? "text" : "password"} 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-400 focus:border-orange-400 outline-none text-slate-700 transition-all placeholder:text-slate-300 pr-10"
                    required
                    />
                    <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                </div>
                </div>

                <div className="flex items-center justify-between">
                <button 
                    type="button"
                    onClick={() => setRememberMe(!rememberMe)}
                    className="flex items-center text-sm text-slate-500 hover:text-slate-700"
                >
                    {rememberMe ? (
                        <CheckSquare className="w-5 h-5 text-orange-600 mr-2" />
                    ) : (
                        <Square className="w-5 h-5 text-slate-300 mr-2" />
                    )}
                    Remember me
                </button>
                <button type="button" className="text-sm font-bold text-slate-900 hover:underline">
                    Forgot password
                </button>
                </div>

                <button 
                type="submit" 
                className="w-full py-4 bg-[#FCD34D] hover:bg-[#FBBF24] text-slate-900 font-bold text-lg rounded-xl shadow-lg shadow-orange-500/10 transition-all transform active:scale-[0.98]"
                >
                Log In
                </button>
            </form>
          )}

        </div>
      </div>
    </div>
  );
};

export default BuyerLogin;