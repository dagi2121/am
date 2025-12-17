import React, { useState } from 'react';
import { Eye, EyeOff, CheckSquare, Square } from 'lucide-react';

interface BuyerSignupProps {
  onSignup: () => void;
  onSignInClick: () => void;
  onGoogleClick?: () => void;
}

const BuyerSignup: React.FC<BuyerSignupProps> = ({ onSignup, onSignInClick, onGoogleClick }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [newsletter, setNewsletter] = useState(true);
  
  const [formData, setFormData] = useState({
      fullName: '',
      phone: '',
      password: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSignup();
  };

  return (
    <div className="min-h-screen flex bg-white animate-in fade-in duration-500">
      {/* Left Side - Illustration */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#f8f9fa] items-center justify-center relative overflow-hidden">
         <div className="relative w-3/4 h-3/4 flex items-center justify-center">
             {/* Reusing the same illustration style for consistency as per screenshots */}
            <div className="relative z-10 transform scale-110">
                 <img 
                    src="https://img.freepik.com/free-vector/online-shopping-concept-illustration_114360-1084.jpg" 
                    alt="Shopping Illustration" 
                    className="max-w-full h-auto object-contain mix-blend-multiply opacity-90"
                    onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1000&auto=format&fit=crop';
                        (e.target as HTMLImageElement).className = "w-full h-full object-cover rounded-2xl shadow-2xl";
                    }}
                 />
            </div>
            {/* Elements */}
            <div className="absolute top-20 left-10 bg-white p-3 rounded-xl shadow-lg animate-pulse">
                 <span className="text-xl font-bold text-slate-800">200.00</span>
            </div>
            <div className="absolute bottom-24 right-12 w-20 h-24 bg-yellow-400 rounded-lg shadow-xl -rotate-12 flex items-center justify-center">
                 <div className="w-8 h-8 rounded-full border-4 border-slate-900"></div>
            </div>
         </div>
      </div>

      {/* Right Side - Signup Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 lg:p-24">
        <div className="max-w-md w-full space-y-8">
          <div className="mb-10">
            <h2 className="text-3xl font-bold text-slate-900 mb-2">Welcome Back!</h2>
            <p className="text-slate-500">Please enter your details.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Full Name <span className="text-red-500">*</span></label>
              <input 
                type="text" 
                value={formData.fullName}
                onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                placeholder="John Doe"
                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-400 focus:border-orange-400 outline-none text-slate-700 transition-all placeholder:text-slate-300"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Phone <span className="text-red-500">*</span></label>
              <input 
                type="tel" 
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                placeholder="+251"
                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-400 focus:border-orange-400 outline-none text-slate-700 transition-all placeholder:text-slate-300"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Password <span className="text-red-500">*</span></label>
              <div className="relative">
                <input 
                  type={showPassword ? "text" : "password"} 
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  placeholder="Enter your password"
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

            <div className="space-y-3 pt-2">
                <button 
                    type="button"
                    onClick={() => setAgreed(!agreed)}
                    className="flex items-center text-sm text-slate-500 hover:text-slate-700 w-full"
                >
                    {agreed ? (
                        <CheckSquare className="w-5 h-5 text-slate-900 mr-2 flex-shrink-0" />
                    ) : (
                        <Square className="w-5 h-5 text-slate-300 mr-2 flex-shrink-0" />
                    )}
                    <span>Agree to <span className="underline cursor-pointer">Terms</span> & <span className="underline cursor-pointer">Policies</span></span>
                </button>

                <button 
                    type="button"
                    onClick={() => setNewsletter(!newsletter)}
                    className="flex items-center text-sm text-slate-500 hover:text-slate-700 w-full"
                >
                    {newsletter ? (
                        <CheckSquare className="w-5 h-5 text-[#F59E0B] mr-2 flex-shrink-0" />
                    ) : (
                        <Square className="w-5 h-5 text-slate-300 mr-2 flex-shrink-0" />
                    )}
                    Get news & offers by email
                </button>
            </div>

            <button 
              type="submit" 
              className="w-full py-4 bg-[#FCD34D] hover:bg-[#FBBF24] text-slate-900 font-bold text-lg rounded-xl shadow-lg shadow-orange-500/10 transition-all transform active:scale-[0.98] mt-4"
            >
              Sign Up
            </button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-slate-400">or</span>
            </div>
          </div>

          <button 
            type="button"
            onClick={onGoogleClick}
            className="w-full py-4 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-lg rounded-xl transition-all flex items-center justify-center gap-3"
          >
            <svg className="w-6 h-6" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.84z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Continue with Google
          </button>

          <p className="text-center text-slate-500">
            Already have an account?{' '}
            <button onClick={onSignInClick} className="text-[#F59E0B] font-bold hover:underline">
              Sign in
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default BuyerSignup;