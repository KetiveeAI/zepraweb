'use client';

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { 
  Settings as SettingsIcon, ShieldAlert, User, Mail, Heart, MessageSquare, 
  CheckCircle2, Trash2, Edit2, Zap, Palette, Sun, Moon, Droplet, Type, 
  Image as ImageIcon, LayoutTemplate, MousePointer2, Check, ChevronRight 
} from 'lucide-react';
import Image from "next/image";
import { showAlert } from "@/components/ui/Alert";
import { useTheme, ThemePreset } from "../contexts/ThemeContext";

// --- THEME BUILDER RESOURCES ---

const fonts = [
    { name: 'Inter', value: 'Inter, sans-serif', type: 'sans', icon: Type },
    { name: 'Roboto', value: "'Roboto', sans-serif", type: 'sans', icon: Type },
    { name: 'Open Sans', value: "'Open Sans', sans-serif", type: 'sans', icon: Type },
    { name: 'Lato', value: "'Lato', sans-serif", type: 'sans', icon: Type },
    { name: 'Montserrat', value: "'Montserrat', sans-serif", type: 'sans', icon: Type },
    { name: 'Raleway', value: "'Raleway', sans-serif", type: 'sans', icon: Type },
    { name: 'Playfair Display', value: "'Playfair Display', serif", type: 'serif', icon: Type },
    { name: 'Merriweather', value: "'Merriweather', serif", type: 'serif', icon: Type },
    { name: 'Lora', value: "'Lora', serif", type: 'serif', icon: Type },
    { name: 'Roboto Mono', value: "'Roboto Mono', monospace", type: 'mono', icon: Type },
    { name: 'Fira Code', value: "'Fira Code', monospace", type: 'mono', icon: Type },
    { name: 'JetBrains Mono', value: "'JetBrains Mono', monospace", type: 'mono', icon: Type },
    { name: 'Dancing Script', value: "'Dancing Script', cursive", type: 'cursive', icon: Type },
    { name: 'Pacifico', value: "'Pacifico', cursive", type: 'cursive', icon: Type },
    { name: 'Great Vibes', value: "'Great Vibes', cursive", type: 'cursive', icon: Type },
    { name: 'Satisfy', value: "'Satisfy', cursive", type: 'cursive', icon: Type },
    { name: 'Caveat', value: "'Caveat', cursive", type: 'hand', icon: Type },
    { name: 'Shadows Into Light', value: "'Shadows Into Light', cursive", type: 'hand', icon: Type },
    { name: 'Indie Flower', value: "'Indie Flower', cursive", type: 'hand', icon: Type },
    { name: 'Oswald', value: "'Oswald', sans-serif", type: 'display', icon: Type },
];

function FontSelector({ currentFont, onChange }: { currentFont: string, onChange: (font: string) => void }) {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const selectedFont = fonts.find(f => f.value === currentFont) || fonts[0];

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between p-3 rounded-xl bg-black/40 border border-white/10 text-white hover:bg-white/5 transition-colors"
            >
                <div className="flex items-center gap-3 min-w-0 flex-1">
                    <selectedFont.icon className="w-4 h-4 opacity-70 flex-shrink-0" />
                    <span style={{ fontFamily: selectedFont.value }} className="text-lg truncate">
                        {selectedFont.name}
                    </span>
                </div>
                <ChevronRight className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-90' : ''}`} />
            </button>

            {isOpen && (
                <div className="absolute top-full left-0 right-0 mt-2 max-h-60 overflow-y-auto bg-black/95 backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl z-[1100] relative">
                    {fonts.map((font) => (
                        <button
                            key={font.name}
                            onClick={() => {
                                onChange(font.value);
                                setIsOpen(false);
                            }}
                            className={`w-full flex items-center gap-3 p-3 hover:bg-blue-600 hover:text-white transition-colors text-left
                                ${currentFont === font.value ? 'bg-blue-500/20 text-blue-400' : 'text-zinc-300'}
                            `}
                        >
                            <font.icon className="w-4 h-4 opacity-70 flex-shrink-0" />
                            <span style={{ fontFamily: font.value }} className="text-lg flex-1 truncate">
                                {font.name}
                            </span>
                            {currentFont === font.value && <Check className="w-4 h-4 flex-shrink-0" />}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
// --- END THEME BUILDER RESOURCES ---

export default function SettingsPage() {
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  
  const [activeTab, setActiveTab] = useState('profile');
  
  const [profileData, setProfileData] = useState<any>(null);
  const [stats, setStats] = useState<any>({ totalLikes: 0, badge: 'None' });
  const [donations, setDonations] = useState<any[]>([]);
  const [recentDiscussions, setRecentDiscussions] = useState<any[]>([]);

  const [pseudonym, setPseudonym] = useState('');
  const [newsletter, setNewsletter] = useState(true);
  const [savingConfig, setSavingConfig] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);

  // --- THEME STATE (Now using Context) ---
  const { preset, customConfig, setPreset, updateConfig } = useTheme();
  const colorInputRef = useRef<HTMLInputElement>(null);
  const bgInputRef = useRef<HTMLInputElement>(null);
  // --- END THEME STATE ---

  useEffect(() => {
    const fetchSessionAndProfile = async () => {
      try {
        const authRes = await fetch('/api/auth/me');
        if (authRes.ok) {
          const authData = await authRes.json();
          if (authData.user) {
            setCurrentUser(authData.user);
            
            // Now fetch profile
            const profRes = await fetch('/api/profile');
            if (profRes.ok) {
              const profData = await profRes.json();
              if (profData.success) {
                setProfileData(profData.profile);
                setPseudonym(profData.profile.pseudonym || '');
                setNewsletter(profData.profile.newsletter_enabled !== false);
                setStats(profData.stats);
                setDonations(profData.donations || []);
                setRecentDiscussions(profData.recentDiscussions || []);
                
                if (profData.profile.effectiveAvatar) {
                  setCurrentUser((prev: any) => prev ? { ...prev, avatar: profData.profile.effectiveAvatar } : prev);
                }
              }
            }
          }
        }
      } catch(err) {
        console.error("Failed to load session/profile", err);
      } finally {
        setLoading(false);
      }
    };
    fetchSessionAndProfile();
  }, []);

  const handleLogin = () => {
    const returnTo = encodeURIComponent(`${window.location.pathname}`);
    window.location.href = `/api/auth/login?returnTo=${returnTo}`;
  };

  const handleSaveProfileConfig = async () => {
    setSavingConfig(true);
    try {
      const res = await fetch('/api/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pseudonym, newsletter_enabled: newsletter })
      });
      if (res.ok) {
        showAlert('Community settings updated successfully! Reloading to apply changes...', 'success');
        setTimeout(() => window.location.reload(), 1200);
      } else {
        showAlert('Failed to save settings.', 'error');
      }
    } catch(err) {
      console.error(err);
      showAlert('Failed to save settings.', 'error');
    } finally {
      setSavingConfig(false);
    }
  };

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 1024 * 1024) {
      showAlert('Avatar image must be below 1MB.', 'error');
      // clear the file input
      e.target.value = '';
      return;
    }

    setUploadingAvatar(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch('/api/profile/custom-avatar', {
        method: 'POST',
        body: formData
      });
      const data = await res.json();
      if (res.ok) {
        setProfileData((prev: any) => prev ? { ...prev, use_custom_avatar: true, custom_avatar: data.path, effectiveAvatar: data.url } : prev);
        setCurrentUser((prev: any) => prev ? { ...prev, avatar: data.url } : prev);
        showAlert('Custom avatar uploaded successfully!', 'success');
      } else {
        showAlert(data.error || 'Failed to upload avatar.', 'error');
      }
    } catch(err) {
      console.error(err);
      showAlert('Upload error.', 'error');
    } finally {
      setUploadingAvatar(false);
    }
  };

  const handleToggleCustomAvatar = async (useCustom: boolean) => {
    try {
      const res = await fetch('/api/profile/custom-avatar', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ useCustom })
      });
      if (res.ok) {
         setProfileData((prev: any) => prev ? { ...prev, use_custom_avatar: useCustom } : prev);
         setCurrentUser((prev: any) => {
            if (!prev || !profileData) return prev;
            return { 
               ...prev, 
               avatar: useCustom ? profileData.effectiveAvatar : profileData.originalAvatar 
            };
         });
      }
    } catch(err) {
      console.error(err);
    }
  };

  const handleDeletePost = async (id: string) => {
    if (!confirm('Are you sure you want to delete this discussion permanently?')) return;
    try {
      const res = await fetch(`/api/community/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setRecentDiscussions(prev => prev.filter(d => d.id !== id));
      } else {
        showAlert('Failed to delete discussion', 'error');
      }
    } catch (err) {
      console.error('Delete error:', err);
      showAlert('An unexpected error occurred', 'error');
    }
  };

  const getBadgeColor = (badge: string) => {
    switch(badge) {
      case 'Diamond': return 'from-cyan-400 to-blue-500';
      case 'Gold': return 'from-yellow-400 to-amber-500';
      case 'Silver': return 'from-slate-300 to-slate-400';
      case 'Bronze': return 'from-amber-600 to-orange-700';
      default: return 'from-zinc-700 to-zinc-800';
    }
  };

  const formatCurrency = (amount: number, currency: string) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount);
  };

  const getProgress = (likes: number) => {
    if (likes >= 100) return { percent: 100, next: 'MAX', current: likes };
    if (likes >= 50) return { percent: ((likes - 50) / 50) * 100, next: 100, current: likes };
    if (likes >= 20) return { percent: ((likes - 20) / 30) * 100, next: 50, current: likes };
    if (likes >= 5) return { percent: ((likes - 5) / 15) * 100, next: 20, current: likes };
    return { percent: (likes / 5) * 100, next: 5, current: likes };
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-white/20 border-t-white animate-spin"></div>
      </div>
    );
  }

  if (!currentUser) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center px-4">
        <div className="bg-white/5 border border-white/10 p-10 rounded-3xl text-center max-w-sm backdrop-blur-xl">
          <ShieldAlert className="w-12 h-12 text-zinc-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-4 text-white">Authentication Required</h2>
          <p className="text-zinc-400 mb-8 text-sm">Please log in to Ketivee to manage your ZepraBrowser configuration and identity.</p>
          <button
            onClick={handleLogin}
            className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold w-full hover:bg-blue-500 transition-colors shadow-[0_0_15px_rgba(37,99,235,0.4)]"
          >
            Login to Continue
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center w-full max-w-7xl mx-auto px-6 py-12 md:py-20 lg:py-24 gap-8">
      
      {/* Header section */}
      <div className="w-full text-left mb-4">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-3">Settings Hub</h1>
        <p className="text-zinc-400 text-lg">Manage your Zepra Engine identity, themes, and contributions</p>
      </div>

      <div className="flex flex-col md:flex-row w-full gap-8 md:gap-12">
        {/* Settings Sidebar */}
        <aside className="flex flex-col w-full md:w-64 shrink-0 gap-1 md:sticky md:top-28 h-max">
           <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-3 px-3">Configuration</h3>
           <button 
             onClick={() => setActiveTab('profile')}
             className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium transition-colors border ${activeTab === 'profile' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' : 'text-zinc-400 border-transparent hover:bg-white/5 hover:text-white'}`}
           >
               <User className="w-4 h-4" /> Account Profile
           </button>
           <button 
             onClick={() => setActiveTab('appearance')}
             className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium transition-colors border mt-1 ${activeTab === 'appearance' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' : 'text-zinc-400 border-transparent hover:bg-white/5 hover:text-white'}`}
           >
               <Palette className="w-4 h-4" /> Appearance Setting
           </button>
           <button 
             onClick={() => setActiveTab('newsletter')}
             className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium transition-colors border mt-1 ${activeTab === 'newsletter' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' : 'text-zinc-400 border-transparent hover:bg-white/5 hover:text-white'}`}
           >
               <Mail className="w-4 h-4" /> Newsletter
           </button>
           <button 
             onClick={() => setActiveTab('donations')}
             className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium transition-colors border mt-1 ${activeTab === 'donations' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' : 'text-zinc-400 border-transparent hover:bg-white/5 hover:text-white'}`}
           >
               <Heart className="w-4 h-4" /> My Donations
           </button>
           <button 
             onClick={() => setActiveTab('posts')}
             className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium transition-colors border mt-1 ${activeTab === 'posts' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' : 'text-zinc-400 border-transparent hover:bg-white/5 hover:text-white'}`}
           >
               <MessageSquare className="w-4 h-4" /> Manage Posts
           </button>
        </aside>

        {/* Dynamic Content Pane */}
        <div className="flex-1 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6 md:p-10 shadow-2xl relative overflow-hidden min-h-[500px]">
           {/* Decorative blur */}
           <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2 opacity-50 pointer-events-none"></div>

           {activeTab === 'profile' && (
             <div className="animate-in fade-in slide-in-from-right-4 duration-300">
               <div className="mb-8 border-b border-white/5 pb-8 relative z-10">
                 <h2 className="text-2xl font-bold mb-2">Community Profile</h2>
                 <p className="text-zinc-400 text-sm max-w-xl">
                   Customize your identity for the Zepra Community. Your custom display name only affects how you appear on this site.
                 </p>
               </div>
               
               <div className="flex flex-col-reverse lg:flex-row gap-10 lg:gap-16 relative z-10">
                  <div className="flex-1 space-y-6">
                     <div>
                       <label className="block text-sm font-medium text-zinc-300 mb-2">Ketivee Account Name</label>
                       <input 
                        type="text" 
                        readOnly 
                        value={currentUser.accountName || currentUser.name || ''} 
                        className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none opacity-50 cursor-not-allowed font-medium" 
                      />
                     </div>
                     <div>
                       <label className="block text-sm font-medium text-blue-400 mb-2">Community Display Name (Optional)</label>
                       <input 
                        type="text" 
                        value={pseudonym}
                        onChange={(e) => setPseudonym(e.target.value)}
                        placeholder="Leave blank to use Ketivee Account Name"
                        className="w-full bg-black/60 border border-blue-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors font-medium" 
                      />
                      <p className="text-xs text-zinc-500 mt-2">Any future posts or replies will use this display name instead of your account name.</p>
                     </div>

                     <div className="pt-6 border-t border-white/5 mt-8 flex flex-col items-start gap-4">
                       <button
                         onClick={handleSaveProfileConfig}
                         disabled={savingConfig}
                         className="bg-blue-600 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-blue-500 transition-colors shadow-lg flex items-center gap-2"
                       >
                         {savingConfig ? <span className="animate-spin border-2 border-white/20 border-t-white rounded-full w-4 h-4" /> : <SettingsIcon size={16} />} 
                         Save Display Name
                       </button>

                       <a 
                         href={process.env.NEXT_PUBLIC_ACCOUNT_URL || 'http://localhost:8956'} 
                         target="_blank" 
                         className="text-sm font-semibold text-zinc-400 hover:text-white underline-offset-4 hover:underline transition-colors mt-2"
                       >
                         Manage global root account details on Ketivee →
                       </a>
                     </div>
                  </div>
                  
                  <div className="flex flex-col items-center lg:items-start gap-3 shrink-0">
                     <span className="text-sm font-medium text-zinc-400 lg:hidden">Avatar Level</span>
                     <div className={`w-32 h-32 md:w-40 md:h-40 rounded-3xl overflow-hidden bg-gradient-to-br ${getBadgeColor(stats.badge)} shadow-2xl border-4 border-black flex items-center justify-center text-4xl md:text-5xl font-bold text-white relative p-1 group`}>
                       <div className="w-full h-full rounded-2xl overflow-hidden bg-zinc-900 border border-white/10 flex items-center justify-center relative">
                         {currentUser?.avatar?.startsWith('http') ? (
                           <Image src={currentUser.avatar} alt="Profile" fill className="object-cover" />
                         ) : (
                           <span className="drop-shadow-sm">{currentUser?.avatar || 'U'}</span>
                         )}
                         {uploadingAvatar && (
                            <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                               <span className="animate-spin border-2 border-white/50 border-t-white rounded-full w-8 h-8" />
                            </div>
                         )}
                       </div>
                       
                       {/* Upload Overlay Element */}
                       <label className="absolute inset-x-1 bottom-1 h-1/3 bg-black/80 backdrop-blur-sm flex items-center justify-center text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer border-t border-white/10 rounded-b-2xl">
                          Change
                          <input type="file" className="hidden" accept="image/*" onChange={handleAvatarUpload} disabled={uploadingAvatar} />
                       </label>
                     </div>
                     
                     <div className="text-center lg:text-left w-full mt-2">
                       {/* Custom Avatar Toggle */}
                       {profileData?.custom_avatar && (
                         <div className="flex items-center justify-center lg:justify-start gap-2 mb-3">
                           <button 
                             onClick={() => handleToggleCustomAvatar(!profileData.use_custom_avatar)}
                             className={`w-8 h-4 rounded-full transition-colors relative flex items-center ${profileData.use_custom_avatar ? 'bg-blue-500' : 'bg-zinc-700'}`}
                           >
                             <span className={`w-3 h-3 bg-white rounded-full absolute transition-transform ${profileData.use_custom_avatar ? 'translate-x-4' : 'translate-x-1'}`} />
                           </button>
                           <span className="text-xs text-zinc-400 font-medium whitespace-nowrap">
                             {profileData.use_custom_avatar ? 'Using Custom Avatar' : 'Using Ketivee Avatar'}
                           </span>
                         </div>
                       )}
                       <p className="text-xs text-zinc-400 font-medium">Rank</p>
                       <p className={`text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r ${getBadgeColor(stats.badge)}`}>
                         {stats.badge} Contributor
                       </p>
                       <p className="text-xs text-zinc-500 mt-1">{stats.totalLikes} Total Upvotes</p>
                       
                       {/* Progress Bar */}
                       <div className="mt-3 w-full mx-auto lg:mx-0 max-w-[160px]">
                         <div className="flex justify-between text-[10px] text-zinc-500 font-bold mb-1">
                           <span>{getProgress(stats.totalLikes).current} / {getProgress(stats.totalLikes).next}</span>
                           <span>{stats.badge === 'Diamond' ? 'Max Rank' : 'Next Rank'}</span>
                         </div>
                         <div className="h-1.5 w-full bg-black/40 rounded-full overflow-hidden border border-white/5">
                           <div 
                             className={`h-full bg-gradient-to-r ${getBadgeColor(stats.badge)}`} 
                             style={{ width: `${getProgress(stats.totalLikes).percent}%` }}
                           />
                         </div>
                       </div>
                     </div>
                  </div>
               </div>
             </div>
           )}

           {activeTab === 'appearance' && (
             <div className="animate-in fade-in slide-in-from-right-4 duration-300">
               <div className="mb-8 border-b border-white/5 pb-8 relative z-10">
                 <h2 className="text-2xl font-bold mb-2">Theme Builder</h2>
                 <p className="text-zinc-400 text-sm max-w-xl">
                   Customize your experience and appearance settings globally.
                 </p>
               </div>
               
               <div className="space-y-8 relative z-10">
                 {/* 1. Presets */}
                 <div className="space-y-3">
                     <label className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Presets</label>
                     <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                         {[
                             { id: 'light', icon: Sun, label: 'Light', color: 'bg-white text-gray-900 border-gray-200' },
                             { id: 'dark', icon: Moon, label: 'Dark', color: 'bg-zinc-900 text-white border-zinc-700' },
                             { id: 'glass', icon: Droplet, label: 'Glass', color: 'bg-gradient-to-br from-blue-400/20 to-purple-500/20 border-white/10 text-white' },
                             { id: 'glass-dark', icon: Droplet, label: 'Glass Dark', color: 'bg-gradient-to-br from-gray-800 to-black text-white border border-gray-700' }
                         ].map((mode) => (
                             <button
                                 key={mode.id}
                                 onClick={() => setPreset(mode.id as ThemePreset)}
                                 className={`relative overflow-hidden group flex flex-col items-center justify-center gap-3 p-4 rounded-xl border-2 transition-all duration-300 ${preset === mode.id
                                     ? 'border-blue-500 scale-105 shadow-lg shadow-blue-500/20 bg-blue-500/10'
                                     : 'border-white/5 hover:border-white/20 hover:bg-white/5'
                                     }`}
                             >
                                 <div className={`w-full h-12 rounded-lg mb-2 ${mode.color} shadow-inner flex items-center justify-center border`}>
                                     <mode.icon className="w-5 h-5 opacity-80" />
                                 </div>
                                 <span className="text-sm font-medium text-white">{mode.label}</span>
                                 {preset === mode.id && (
                                     <div className="absolute top-2 right-2 text-blue-500">
                                         <Check className="w-4 h-4" />
                                     </div>
                                 )}
                             </button>
                         ))}
                     </div>
                 </div>

                 <hr className="border-white/10" />

                 {/* 2. Granular Customization Grid */}
                 <div className="grid md:grid-cols-2 gap-8">
                     {/* Typography */}
                     <div className="space-y-3 relative z-50">
                         <label className="flex items-center gap-2 text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                             <Type className="w-4 h-4" /> Typography
                         </label>

                         <FontSelector
                             currentFont={customConfig.fontFamily}
                             onChange={(font) => updateConfig('fontFamily', font)}
                         />
                     </div>

                     {/* Primary Color */}
                     <div className="space-y-3">
                         <label className="flex items-center gap-2 text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                             <Palette className="w-4 h-4" /> Primary Highlight
                         </label>
                         <div className="flex items-center gap-4">
                             <button
                                 onClick={() => colorInputRef.current?.click()}
                                 className="w-12 h-12 rounded-full border border-white/10 shadow-sm transition-transform hover:scale-110"
                                 style={{ backgroundColor: customConfig.primaryColor }}
                             />
                             <input
                                 ref={colorInputRef}
                                 type="color"
                                 value={customConfig.primaryColor}
                                 onChange={(e) => updateConfig('primaryColor', e.target.value)}
                                 className="opacity-0 w-0 h-0 absolute"
                             />
                             <span className="text-sm text-zinc-300 font-mono">
                                 {customConfig.primaryColor}
                             </span>
                         </div>
                     </div>

                     {/* Background (Color or Image) */}
                     <div className="space-y-3 md:col-span-2">
                         <label className="flex items-center gap-2 text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                             <ImageIcon className="w-4 h-4" /> Background
                         </label>
                         <div className="flex gap-4">
                             <input
                                 type="text"
                                 value={customConfig.backgroundColor}
                                 onChange={(e) => updateConfig('backgroundColor', e.target.value)}
                                 placeholder="Hex (#fff), URL (http://...), or Gradient (linear-gradient(...))"
                                 className="flex-1 p-3 rounded-xl bg-black/40 border border-white/10 text-white outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm"
                             />
                             <div className="relative">
                                 <input
                                     ref={bgInputRef}
                                     type="color"
                                     onChange={(e) => updateConfig('backgroundColor', e.target.value)}
                                     className="opacity-0 absolute inset-0 w-full h-full cursor-pointer"
                                 />
                                 <button className="h-full px-4 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors">
                                     Pick Color
                                 </button>
                             </div>
                         </div>
                         <p className="text-xs text-zinc-500 mb-2">
                             Tip: For Glass themes, use a high-resolution image URL.
                         </p>

                         {/* Gradient Presets */}
                         <div className="mt-2 p-3 bg-black/20 border border-white/5 rounded-xl">
                             <span className="text-xs text-zinc-500 block mb-3 font-medium tracking-wide uppercase">Pre-built Gradient Templates</span>
                             <div className="flex gap-3 flex-wrap">
                                 {[
                                     { label: 'Ketivee Deep', value: 'linear-gradient(to bottom right, #0f172a, #1e3a8a)' },
                                     { label: 'Cyber Punk', value: 'linear-gradient(135deg, #4c1d95, #c026d3)' },
                                     { label: 'Neon Sunset', value: 'linear-gradient(to right, #ff416c, #ff4b2b)' },
                                     { label: 'Midnight Glass', value: 'linear-gradient(to bottom, #050505, #111111, #1e1b4b)' },
                                     { label: 'Emerald Dream', value: 'linear-gradient(135deg, #064e3b, #059669)' },
                                     { label: 'Crimson Night', value: 'linear-gradient(to bottom right, #450a0a, #991b1b)' },
                                 ].map((grad, i) => (
                                     <button
                                         key={i}
                                         onClick={() => updateConfig('backgroundColor', grad.value)}
                                         className={`w-10 h-10 rounded-full border-2 transition-transform hover:scale-110 shadow-lg ${customConfig.backgroundColor === grad.value ? 'scale-110 border-white' : 'border-white/10'}`}
                                         style={{ background: grad.value }}
                                         title={grad.label}
                                     />
                                 ))}
                             </div>
                         </div>
                     </div>

                     {/* Background Effects */}
                     <div className="space-y-3 md:col-span-2">
                         <label className="flex items-center justify-between p-4 bg-black/40 border border-white/10 rounded-xl cursor-pointer hover:bg-white/5 transition-colors">
                            <div>
                                <h3 className="text-sm font-medium text-white mb-1">Animated Glass Background</h3>
                                <p className="text-xs text-zinc-500">Enable or disable the 3D liquid animated effect in glass themes.</p>
                            </div>
                            <div className={`relative w-12 h-6 rounded-full transition-colors ${customConfig.enableAnimatedBg !== false ? 'bg-blue-500' : 'bg-zinc-700'}`}>
                                <div className={`absolute top-1 bg-white h-4 w-4 rounded-full transition-transform ${customConfig.enableAnimatedBg !== false ? 'translate-x-7' : 'translate-x-1'}`} />
                            </div>
                            <input 
                                type="checkbox" 
                                className="sr-only" 
                                checked={customConfig.enableAnimatedBg !== false} 
                                onChange={(e) => updateConfig('enableAnimatedBg', e.target.checked)} 
                            />
                         </label>
                     </div>

                     {/* Styles: Radius & Cursor */}
                     <div className="space-y-3">
                         <label className="flex items-center gap-2 text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                             <LayoutTemplate className="w-4 h-4" /> Border Radius
                         </label>
                         <div className="flex gap-2">
                             {['0px', '8px', '12px', '24px'].map((r) => (
                                 <button
                                     key={r}
                                     onClick={() => updateConfig('borderRadius', r)}
                                     className={`flex-1 py-2 text-sm rounded-lg border transition-all ${customConfig.borderRadius === r
                                         ? 'border-blue-500 bg-blue-500 text-white'
                                         : 'border-white/10 hover:bg-white/5 text-zinc-300'
                                         }`}
                                 >
                                     {r === '0px' ? 'Square' : r === '24px' ? 'Round' : r}
                                 </button>
                             ))}
                         </div>
                     </div>

                     <div className="space-y-3">
                         <label className="flex items-center gap-2 text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                             <MousePointer2 className="w-4 h-4" /> Cursor Style
                         </label>
                         <div className="flex gap-2">
                             {[
                                 { id: 'default', label: 'Default' },
                                 { id: 'custom-1', label: 'Neon Blue' },
                                 { id: 'custom-2', label: 'Neon Green' }
                             ].map((c) => (
                                 <button
                                     key={c.id}
                                     onClick={() => updateConfig('cursorStyle', c.id as any)}
                                     className={`flex-1 py-2 text-sm rounded-lg border transition-all ${customConfig.cursorStyle === c.id
                                         ? 'border-blue-500 bg-blue-500 text-white'
                                         : 'border-white/10 hover:bg-white/5 text-zinc-300'
                                         }`}
                                 >
                                     {c.label}
                                 </button>
                             ))}
                         </div>
                     </div>
                 </div>
               </div>
             </div>
           )}

           {activeTab === 'newsletter' && (
             <div className="animate-in fade-in slide-in-from-right-4 duration-300">
               <div className="mb-8 border-b border-white/5 pb-8">
                 <h2 className="text-2xl font-bold mb-2">Zepra Newsletter</h2>
                 <p className="text-zinc-400 text-sm max-w-xl">
                   Stay up-to-date with bleeding-edge browser architecture, engine releases, and deep-dive technical articles written by our engineering team.
                 </p>
               </div>
               
               <div className="bg-black/40 border border-white/5 rounded-2xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                 <div>
                   <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-1">
                     <Mail size={18} className="text-blue-400" /> Executive Engineering Digest
                   </h3>
                   <p className="text-sm text-zinc-500">Weekly recaps of Git logs, GC optimizations, and Render timings.</p>
                 </div>
                 
                 <label className="relative inline-flex items-center cursor-pointer shadow-lg rounded-full shrink-0">
                    <input 
                      type="checkbox" 
                      value="" 
                      className="sr-only peer" 
                      checked={newsletter}
                      onChange={(e) => {
                        setNewsletter(e.target.checked);
                        // Auto-save immediately for UX
                        fetch('/api/profile', {
                          method: 'PUT',
                          headers: { 'Content-Type': 'application/json' },
                          body: JSON.stringify({ pseudonym, newsletter_enabled: e.target.checked })
                        });
                      }}
                    />
                    <div className="w-14 h-7 bg-zinc-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-blue-500"></div>
                 </label>
               </div>
             </div>
           )}

           {activeTab === 'donations' && (
             <div className="animate-in fade-in slide-in-from-right-4 duration-300">
               <div className="mb-8 border-b border-white/5 pb-8">
                 <h2 className="text-2xl font-bold mb-2">Contribution History</h2>
                 <p className="text-zinc-400 text-sm max-w-xl">
                   Your financial support allows Ketivee engineers to work full-time on eliminating corporate browser monopolies. Thank you.
                 </p>
               </div>

               {donations.length === 0 ? (
                 <div className="p-10 text-center bg-black/30 border border-white/5 rounded-2xl">
                   <Heart className="w-10 h-10 text-zinc-600 mx-auto mb-3" />
                   <p className="text-zinc-400 font-medium">No donation records found for your account.</p>
                   <Link href="/sponsor" className="text-blue-400 text-sm hover:underline mt-2 inline-block">Support the project →</Link>
                 </div>
               ) : (
                 <div className="space-y-4">
                   {donations.map((d: any) => (
                     <div key={d.id} className="bg-black/40 border border-white/10 rounded-xl p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                       <div>
                         <p className="text-white font-bold text-lg mb-1">{formatCurrency(d.amount, d.currency)}</p>
                         <div className="flex items-center gap-3 text-xs text-zinc-500 font-medium">
                           <span className="uppercase bg-white/10 px-2 py-0.5 rounded text-zinc-300">{d.type}</span>
                           <span>{new Date(d.created_at).toLocaleDateString()}</span>
                           <span>ID: {d.order_id || `ZPR_${d.id}`}</span>
                         </div>
                       </div>
                       <div>
                         <span className="flex items-center gap-1.5 text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-lg">
                           <CheckCircle2 size={14} /> Confirmed
                         </span>
                       </div>
                     </div>
                   ))}
                 </div>
               )}
             </div>
           )}

           {activeTab === 'posts' && (
             <div className="animate-in fade-in slide-in-from-right-4 duration-300">
               <div className="mb-8 border-b border-white/5 pb-8">
                 <h2 className="text-2xl font-bold mb-2">My Discussions</h2>
                 <p className="text-zinc-400 text-sm max-w-xl">
                   A historical view of discussions authored by your handle.
                 </p>
               </div>

               {recentDiscussions.length === 0 ? (
                 <div className="p-10 text-center bg-black/30 border border-white/5 rounded-2xl">
                   <MessageSquare className="w-10 h-10 text-zinc-600 mx-auto mb-3" />
                   <p className="text-zinc-400 font-medium">You haven't posted any community discussions yet.</p>
                 </div>
               ) : (
                 <div className="space-y-3">
                   {recentDiscussions.map((d: any) => (
                     <div key={d.id} className="bg-black/40 border border-white/5 hover:border-white/10 transition-colors rounded-xl p-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                       <div className="flex-1 min-w-0 pr-4">
                         <div className="flex items-center gap-2 mb-1">
                           <span className="text-[10px] font-bold uppercase tracking-wider text-blue-400 bg-blue-500/10 px-2.5 py-0.5 rounded-full">{d.category}</span>
                           <span className="text-xs text-zinc-500">{new Date(d.created_at).toLocaleDateString()}</span>
                         </div>
                         <h4 className="text-white font-medium truncate">{d.title}</h4>
                         <p className="text-xs text-zinc-500 mt-1">{d.likes} Likes • {d.replies} Replies</p>
                       </div>
                       
                       <div className="flex gap-2 shrink-0">
                         <Link 
                           href="/community" 
                           onClick={() => localStorage.setItem('zepra-discussion-focus', d.id)}
                           className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
                         >
                           <Edit2 size={16} />
                         </Link>
                         <button 
                           onClick={() => handleDeletePost(d.id)}
                           className="p-2 rounded-lg bg-red-500/10 border border-transparent hover:border-red-500/30 text-red-500 hover:text-red-400 transition-colors"
                         >
                           <Trash2 size={16} />
                         </button>
                       </div>
                     </div>
                   ))}
                 </div>
               )}
             </div>
           )}
        </div>
      </div>
    </div>
  );
}
