import React, { useState, useEffect } from 'react';
import { User, Settings, Wallet, Share2, FileText, RefreshCcw, Bell, Edit2, CheckCircle, ChevronDown, Loader2 } from 'lucide-react';

interface UserProfileProps {
  userSession: { 
    name: string; 
    email: string;
    phone?: string;
    gender?: string;
    dob?: string;
  } | null;
  onLogout: () => void;
  onUpdateProfile: (data: { name: string; email: string; phone: string; gender: string; dob: string }) => void;
}

const UserProfile: React.FC<UserProfileProps> = ({ userSession, onLogout, onUpdateProfile }) => {
  const [activeTab, setActiveTab] = useState('profile');
  
  // Parse name from session or default if available
  const defaultName = userSession?.name || 'malefya 01';
  const names = defaultName.split(' ');
  
  const [firstName, setFirstName] = useState(names[0] || 'malefya');
  const [lastName, setLastName] = useState(names.slice(1).join(' ') || '01');
  const [email, setEmail] = useState(userSession?.email || 'malefya88@gmail.com');
  const [phone, setPhone] = useState(userSession?.phone || '');
  const [dob, setDob] = useState(userSession?.dob || '2025-12-15');
  const [gender, setGender] = useState(userSession?.gender || 'male');
  
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    setShowSuccess(false);

    // Simulate network request
    setTimeout(() => {
        const fullName = `${firstName} ${lastName}`.trim();
        onUpdateProfile({
            name: fullName,
            email,
            phone,
            gender,
            dob
        });
        setIsSaving(false);
        setShowSuccess(true);
        
        // Hide success message after 3s
        setTimeout(() => setShowSuccess(false), 3000);
    }, 800);
  };

  const navItems = [
    { id: 'profile', label: 'profile', icon: User },
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'wallet', label: 'Wallet', icon: Wallet },
    { id: 'referrals', label: 'Referrals', icon: Share2 },
    { id: 'orders', label: 'Order history', icon: FileText },
    { id: 'refunds', label: 'Order refunds', icon: RefreshCcw },
    { id: 'notifications', label: 'Notifications', icon: Bell },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row gap-8 lg:gap-16 bg-white animate-in fade-in duration-500">
      {/* Sidebar */}
      <aside className="w-full md:w-64 flex-shrink-0">
        <nav className="space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center space-x-4 px-5 py-4 rounded-xl transition-all duration-200 font-bold text-sm capitalize ${
                activeTab === item.id
                  ? 'bg-gray-100 text-slate-900'
                  : 'text-slate-500 hover:bg-gray-50 hover:text-slate-900'
              }`}
            >
              <item.icon className={`w-5 h-5 ${activeTab === item.id ? 'text-slate-900' : 'text-slate-400'}`} />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 max-w-4xl">
        <h1 className="text-3xl font-bold text-slate-900 mb-8 capitalize">{activeTab}</h1>

        {activeTab === 'profile' && (
          <>
            {/* Profile Picture */}
            <div className="mb-10 relative inline-block group">
              <div className="w-24 h-24 rounded-full bg-slate-900 border-4 border-white shadow-lg overflow-hidden">
                 <img src={`https://ui-avatars.com/api/?name=${firstName}+${lastName}&background=0f172a&color=fff`} alt="Profile" className="w-full h-full object-cover" />
              </div>
              <button className="absolute bottom-0 right-0 p-2 bg-slate-600 hover:bg-slate-700 text-white rounded-full border-2 border-white shadow-md transition-colors">
                <Edit2 className="w-3 h-3" />
              </button>
            </div>

            {/* General Info Form */}
            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-6">General info</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                
                {/* First Name */}
                <div>
                   <label className="block text-xs font-bold text-slate-500 mb-2 ml-1">First name</label>
                   <input 
                     type="text" 
                     value={firstName} 
                     onChange={(e) => setFirstName(e.target.value)}
                     className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all font-medium text-slate-700"
                   />
                </div>

                {/* Last Name */}
                <div>
                   <label className="block text-xs font-bold text-slate-500 mb-2 ml-1">Last name</label>
                   <input 
                     type="text" 
                     value={lastName} 
                     onChange={(e) => setLastName(e.target.value)}
                     className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all font-medium text-slate-700"
                   />
                </div>

                {/* Date of Birth */}
                <div>
                   <label className="block text-xs font-bold text-slate-500 mb-2 ml-1">Year of birth</label>
                   <div className="relative">
                    <input 
                        type="date" 
                        value={dob} 
                        onChange={(e) => setDob(e.target.value)}
                        className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all font-medium text-slate-700"
                    />
                   </div>
                </div>

                {/* Phone */}
                <div>
                   <label className="block text-xs font-bold text-slate-500 mb-2 ml-1">Phone</label>
                   <div className="relative">
                     <input 
                       type="tel" 
                       value={phone} 
                       onChange={(e) => setPhone(e.target.value)}
                       className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all font-medium text-slate-700"
                     />
                     <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-black text-white text-xs font-bold px-4 py-1.5 rounded-lg hover:bg-slate-800 transition-colors">
                        Verify
                     </button>
                   </div>
                </div>

                {/* Email */}
                <div>
                   <label className="block text-xs font-bold text-slate-500 mb-2 ml-1">Email</label>
                   <div className="relative">
                     <input 
                       type="email" 
                       value={email} 
                       onChange={(e) => setEmail(e.target.value)}
                       className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all font-medium text-slate-700"
                     />
                     <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center bg-[#00C853] text-white text-xs font-bold px-3 py-1.5 rounded-full">
                        Verified
                        <div className="ml-1 w-3 h-3 bg-white rounded-full flex items-center justify-center">
                            <CheckCircle className="w-3 h-3 text-[#00C853] fill-[#00C853]" />
                        </div>
                     </div>
                   </div>
                </div>

                {/* Gender */}
                <div>
                   <label className="block text-xs font-bold text-slate-500 mb-2 ml-1">Gender</label>
                   <div className="relative">
                     <select 
                       value={gender} 
                       onChange={(e) => setGender(e.target.value)}
                       className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all font-medium text-slate-700 appearance-none"
                     >
                        <option value="male">male</option>
                        <option value="female">female</option>
                        <option value="other">other</option>
                     </select>
                     <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                   </div>
                </div>

              </div>

              <div className="mt-10 flex gap-4 items-center">
                 <button 
                    onClick={handleSave}
                    disabled={isSaving}
                    className="px-10 py-3 bg-black text-white font-bold rounded-xl hover:bg-slate-800 transition-colors shadow-lg disabled:opacity-70 flex items-center justify-center min-w-[120px]"
                 >
                    {isSaving ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Save'}
                 </button>
                 <button className="px-8 py-3 bg-slate-50 text-slate-500 font-bold rounded-xl hover:bg-slate-100 transition-colors">
                    Change password
                 </button>
                 {showSuccess && (
                    <span className="text-green-600 font-bold flex items-center animate-in fade-in">
                        <CheckCircle className="w-5 h-5 mr-2" />
                        Saved successfully
                    </span>
                 )}
              </div>
            </div>
          </>
        )}
        
        {activeTab !== 'profile' && (
            <div className="text-center py-20 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                <p className="text-slate-500">The {activeTab} section is under development.</p>
            </div>
        )}
      </div>
    </div>
  );
};

export default UserProfile;