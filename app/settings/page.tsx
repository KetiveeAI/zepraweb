'use client';

import Link from "next/link";
import { useState, useEffect } from "react";
import { Settings as SettingsIcon, ShieldAlert, User, Mail, Heart, MessageSquare, CheckCircle2, Trash2, Edit2, Zap } from 'lucide-react';
import Image from "next/image";
import { showAlert } from "@/components/ui/Alert";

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
    const returnTo = encodeURIComponent(`${window.location.origin}/settings`);
    const authUrl = process.env.NEXT_PUBLIC_AUTH_URL || 'http://localhost:7951';
    window.location.href = `${authUrl}/login?returnTo=${returnTo}`;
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
        showAlert('Community settings updated successfully!', 'success');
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
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-3">Community Hub</h1>
        <p className="text-zinc-400 text-lg">Manage your Zepra Engine identity, newsletters, and contributions</p>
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
                   <Link href="/dev" className="text-blue-400 text-sm hover:underline mt-2 inline-block">Support the project →</Link>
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
