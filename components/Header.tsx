import React, { useState, useRef, useEffect } from 'react';
import { Search, Menu, Store, Scale, User, Settings, LogOut, Bell, Home, X } from 'lucide-react';
import { ViewState } from '../types';

interface HeaderProps {
  comparisonCount: number;
  onNavigate: (view: ViewState) => void;
  onSearchClick: () => void;
  onJoinClick: () => void;
  onOpenComparison: () => void;
  activeCategory: string;
  onSelectCategory: (category: string) => void;
  sellerSession?: { name: string; id: string } | null;
  onSellerDashboardClick: () => void;
  userSession?: { name: string; email: string } | null;
  onUserLogout?: () => void;
  language: 'en' | 'am';
  onToggleLanguage: () => void;
  t: any;
}

const Header: React.FC<HeaderProps> = ({ 
  comparisonCount,
  onNavigate, 
  onSearchClick, 
  onJoinClick,
  onOpenComparison,
  activeCategory,
  onSelectCategory,
  sellerSession,
  onSellerDashboardClick,
  userSession,
  onUserLogout,
  language,
  onToggleLanguage,
  t
}) => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Custom Logo SVG Component
  const Logo = () => (
    <svg width="48" height="48" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="50%" stopColor="#D97706" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
      </defs>
      {/* Outer Circle Ring */}
      <circle cx="50" cy="50" r="46" stroke="url(#logoGradient)" strokeWidth="4" />
      
      {/* AM Text - Stylized */}
      <text x="20" y="65" fontFamily="serif" fontSize="45" fontWeight="bold" fill="url(#logoGradient)">A</text>
      <text x="52" y="65" fontFamily="serif" fontSize="45" fontWeight="bold" fill="url(#logoGradient)">M</text>
      
      {/* Shopping Cart Element integrated */}
      <path d="M48 45 L52 45 L54 55 L70 55 L72 45" stroke="url(#logoGradient)" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="56" cy="60" r="2" fill="url(#logoGradient)" />
      <circle cx="68" cy="60" r="2" fill="url(#logoGradient)" />
      
      {/* Star on top */}
      <path d="M50 20 L52 26 L58 26 L53 30 L55 36 L50 32 L45 36 L47 30 L42 26 L48 26 Z" fill="url(#logoGradient)" />
    </svg>
  );

  // Flag Icon (Circle) - Ethiopia
  const EthioFlag = () => (
    <svg width="24" height="24" viewBox="0 0 32 32" className="rounded-full shadow-sm border border-slate-100">
      <circle cx="16" cy="16" r="16" fill="#FFF" />
      <g clipPath="url(#clip0)">
        <path fill="#009A44" d="M0 0h32v10.667H0z"/>
        <path fill="#FFD100" d="M0 10.667h32v10.666H0z"/>
        <path fill="#EF3340" d="M0 21.333h32V32H0z"/>
        <circle cx="16" cy="16" r="6" fill="#0033A0"/>
        <path fill="#FFD100" d="M16 11l1.5 3.5H21l-3 2.5 1 4-3.5-2.5-3.5 2.5 1-4-3-2.5h3.5z"/>
      </g>
      <defs>
        <clipPath id="clip0">
          <circle cx="16" cy="16" r="16"/>
        </clipPath>
      </defs>
    </svg>
  );

  // Flag Icon (Circle) - UK
  const UKFlag = () => (
    <svg width="24" height="24" viewBox="0 0 32 32" className="rounded-full shadow-sm border border-slate-100">
      <circle cx="16" cy="16" r="16" fill="#012169" />
      <g clipPath="url(#clipUK)">
        {/* White Crosses */}
        <path d="M0 0 L32 32 M32 0 L0 32" stroke="white" strokeWidth="6" />
        <path d="M16 0 V32 M0 16 H32" stroke="white" strokeWidth="6" />
        {/* Red Crosses */}
        <path d="M0 0 L32 32 M32 0 L0 32" stroke="#C8102E" strokeWidth="2" />
        <path d="M16 0 V32 M0 16 H32" stroke="#C8102E" strokeWidth="4" />
      </g>
      <defs>
        <clipPath id="clipUK">
          <circle cx="16" cy="16" r="16"/>
        </clipPath>
      </defs>
    </svg>
  );

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <div 
            className="flex items-center gap-3 cursor-pointer group" 
            onClick={() => {
              onNavigate(ViewState.HOME);
              onSelectCategory('All');
            }}
          >
            <div className="relative flex items-center justify-center transform group-hover:scale-105 transition-transform">
               <Logo />
            </div>
            
            <div className="flex flex-col justify-center">
              <span className="text-2xl font-bold text-slate-700 leading-none tracking-tight">Addis-market</span>
              <span className="text-[10px] font-medium text-slate-500 tracking-[0.2em] uppercase mt-1">PREMIUM E-COMMERCE</span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-6">
            
            {/* Language Switcher - Taskbar Item */}
            <button 
                onClick={onToggleLanguage}
                className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-50 border border-orange-100 text-orange-700 hover:bg-orange-100 hover:border-orange-200 transition-all hover:shadow-sm active:scale-95"
                title={language === 'en' ? 'Switch to Amharic' : 'Switch to English'}
            >
                {language === 'en' ? <UKFlag /> : <EthioFlag />}
                <span className="text-sm font-bold hidden sm:inline-block">
                    {language === 'en' ? 'English' : 'Amharic'}
                </span>
            </button>

            {!userSession && !sellerSession ? (
                // Guest View
                <>
                   <div className="hidden md:flex items-center text-slate-600 font-bold text-sm tracking-wide">
                       <button 
                         onClick={onJoinClick}
                         className="hover:text-[#00C853] transition-colors px-1"
                       >
                         {t.signIn}
                       </button>
                   </div>

                   {/* Mobile Menu Toggle */}
                   <button 
                     className="md:hidden text-slate-600 p-1 hover:bg-slate-100 rounded-lg transition-colors"
                     onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                   >
                      {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                   </button>
                </>
            ) : (
                // Authenticated View
                <div className="flex items-center gap-4">
                     <button 
                        onClick={onSearchClick}
                        className="text-slate-500 hover:text-[#00C853] p-2 hover:bg-green-50 rounded-full transition-all"
                     >
                        <Search className="w-5 h-5" />
                     </button>

                     <button className="relative text-slate-500 hover:text-[#00C853] p-2 hover:bg-green-50 rounded-full transition-all">
                        <Bell className="w-5 h-5" />
                        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                     </button>
                     
                     {sellerSession && (
                        <button 
                          onClick={onSellerDashboardClick}
                          className="hidden sm:flex bg-[#00C853] text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase items-center gap-2 hover:bg-[#00A844] shadow-md shadow-green-500/20 transition-all"
                        >
                          <Store className="w-3 h-3" />
                          {t.myShop}
                        </button>
                     )}

                     {/* Profile */}
                     <div className="relative" ref={dropdownRef}>
                        <button 
                            onClick={() => setIsProfileOpen(!isProfileOpen)}
                            className="flex items-center gap-2 outline-none"
                        >
                            <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center overflow-hidden hover:border-[#00C853] transition-colors">
                                <img src={`https://ui-avatars.com/api/?name=${userSession ? userSession.name : sellerSession?.name}&background=0f172a&color=fff`} alt="Profile" className="w-full h-full object-cover" />
                            </div>
                        </button>

                        {/* Dropdown Menu */}
                        {isProfileOpen && (
                            <div className="absolute right-0 mt-3 w-72 bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden animate-in fade-in zoom-in-95 duration-200 z-50 text-slate-900">
                                {/* User Info Header */}
                                <div className="p-4 flex items-center gap-3 border-b border-slate-50">
                                    <div className="w-12 h-12 rounded-full border-2 border-[#F59E0B] p-0.5">
                                        <div className="w-full h-full rounded-full bg-slate-900 overflow-hidden">
                                             <img src={`https://ui-avatars.com/api/?name=${userSession ? userSession.name : sellerSession?.name}&background=0f172a&color=fff`} alt="Profile" className="w-full h-full object-cover" />
                                        </div>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="font-bold text-slate-900 truncate">{userSession?.name || sellerSession?.name}</p>
                                        <p className="text-xs text-slate-500 truncate">{userSession?.email || sellerSession?.id}</p>
                                    </div>
                                </div>

                                {/* Menu Items */}
                                <div className="p-2">
                                    {sellerSession && (
                                        <button 
                                          onClick={() => {
                                            onSellerDashboardClick();
                                            setIsProfileOpen(false);
                                          }}
                                          className="w-full flex md:hidden items-center gap-3 px-3 py-2.5 text-slate-600 hover:bg-slate-50 rounded-xl transition-colors text-sm font-medium"
                                        >
                                            <Store className="w-4 h-4" />
                                            {t.myShop}
                                        </button>
                                    )}
                                    {userSession && (
                                      <>
                                        <button 
                                          onClick={() => {
                                            onNavigate(ViewState.USER_PROFILE);
                                            setIsProfileOpen(false);
                                          }}
                                          className="w-full flex items-center gap-3 px-3 py-2.5 text-slate-600 hover:bg-slate-50 rounded-xl transition-colors text-sm font-medium"
                                        >
                                            <User className="w-4 h-4" />
                                            {t.profile}
                                        </button>
                                        <button 
                                          onClick={() => {
                                            onNavigate(ViewState.USER_PROFILE);
                                            setIsProfileOpen(false);
                                          }}
                                          className="w-full flex items-center gap-3 px-3 py-2.5 text-slate-600 hover:bg-slate-50 rounded-xl transition-colors text-sm font-medium"
                                        >
                                            <Settings className="w-4 h-4" />
                                            {t.settings}
                                        </button>
                                      </>
                                    )}
                                    
                                    {/* Mobile Language Toggle inside Profile for Auth Users */}
                                    <button 
                                        onClick={() => {
                                            onToggleLanguage();
                                            setIsProfileOpen(false);
                                        }}
                                        className="w-full flex md:hidden items-center gap-3 px-3 py-2.5 text-slate-600 hover:bg-slate-50 rounded-xl transition-colors text-sm font-medium"
                                    >
                                        <div className="w-4 h-4 rounded-full overflow-hidden flex items-center justify-center">
                                            {language === 'en' ? <UKFlag /> : <EthioFlag />}
                                        </div>
                                        {language === 'en' ? 'Amharic' : 'English'}
                                    </button>

                                    <button 
                                        onClick={() => {
                                            if (onUserLogout) onUserLogout();
                                            setIsProfileOpen(false);
                                        }}
                                        className="w-full flex items-center gap-3 px-3 py-2.5 text-slate-600 hover:bg-red-50 hover:text-red-600 rounded-xl transition-colors text-sm font-medium mt-1"
                                    >
                                        <LogOut className="w-4 h-4" />
                                        {t.logout}
                                    </button>
                                </div>
                            </div>
                        )}
                     </div>
                </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Mobile Menu Drawer (Guest Only) */}
      {isMobileMenuOpen && (
        <div className="absolute top-[80px] left-0 w-full bg-white border-b border-slate-200 shadow-xl md:hidden animate-in slide-in-from-top-2 z-40">
            <div className="p-4 space-y-2">
                <button 
                    onClick={() => {
                        onNavigate(ViewState.HOME);
                        onSelectCategory('All');
                        setIsMobileMenuOpen(false);
                    }}
                    className="flex items-center w-full p-3 rounded-xl hover:bg-slate-50 font-bold text-slate-700 transition-colors"
                >
                    <Home className="w-5 h-5 mr-3 text-slate-400" />
                    Home
                </button>
                
                <button 
                    onClick={() => {
                        onJoinClick();
                        setIsMobileMenuOpen(false);
                    }}
                    className="flex items-center w-full p-3 rounded-xl hover:bg-slate-50 font-bold text-slate-700 transition-colors"
                >
                    <User className="w-5 h-5 mr-3 text-slate-400" />
                    {t.signIn}
                </button>

                <div className="h-px bg-slate-100 my-2"></div>

                <button 
                    onClick={() => {
                        onToggleLanguage();
                        setIsMobileMenuOpen(false);
                    }}
                    className="flex items-center w-full p-3 rounded-xl hover:bg-slate-50 font-bold text-slate-700 transition-colors"
                >
                    <div className="mr-3">{language === 'en' ? <UKFlag /> : <EthioFlag />}</div>
                    <span>{language === 'en' ? 'Switch to Amharic' : 'Switch to English'}</span>
                </button>
            </div>
        </div>
      )}
    </header>
  );
};

export default Header;