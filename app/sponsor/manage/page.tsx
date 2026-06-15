"use client";

import React, { useState } from 'react';
import { ShieldAlert, Loader2, CheckCircle2, Search } from 'lucide-react';

export default function ManageDonationPage() {
  const [subscriptionId, setSubscriptionId] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleCancel = async () => {
    if (!subscriptionId.trim().startsWith('sub_')) {
      setError("Please enter a valid Razorpay Subscription ID (starts with sub_)");
      return;
    }

    setIsLoading(true);
    setError('');
    
    try {
      const response = await fetch('/api/subscriptions/cancel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subscription_id: subscriptionId.trim() })
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to cancel subscription');
      }
      
      setSuccess(true);
      setSubscriptionId('');
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-[120px] pb-24 px-6 flex flex-col items-center selection:bg-red-500/30">
      <div className="w-full max-w-xl">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-500/10 border border-red-500/20 mb-6 shadow-[0_0_30px_rgba(239,68,68,0.1)]">
             <ShieldAlert size={28} className="text-red-500" />
          </div>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">
            Manage Support
          </h1>
          <p className="text-lg text-zinc-400 max-w-md mx-auto">
            You can cancel your recurring support at any time. Simply enter your subscription ID from your email receipt.
          </p>
        </div>

        <div className="bg-[#121214] border border-white/10 rounded-2xl p-8 shadow-[0_0_50px_rgba(0,0,0,0.5)] mt-8 relative overflow-hidden">
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-red-500 via-orange-500 to-red-500"></div>
          
          {success ? (
            <div className="flex flex-col items-center justify-center text-center py-8 animate-in zoom-in-95 duration-500">
               <div className="w-16 h-16 rounded-full bg-green-500/20 border border-green-500/50 flex items-center justify-center mb-6">
                 <CheckCircle2 size={32} className="text-green-500" />
               </div>
               <h2 className="text-2xl font-bold text-white mb-2">Subscription Cancelled</h2>
               <p className="text-zinc-400">
                 Your recurring support has been successfully terminated. Thank you for your past contributions.
               </p>
               <button 
                 onClick={() => setSuccess(false)}
                 className="mt-8 px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-medium rounded-xl transition-colors"
               >
                 Manage Another
               </button>
            </div>
          ) : (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-zinc-400 mb-2">Subscription ID</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500">
                    <Search size={18} />
                  </span>
                  <input 
                    type="text" 
                    value={subscriptionId}
                    onChange={(e) => setSubscriptionId(e.target.value)}
                    placeholder="e.g. sub_P12345ABCD"
                    className="w-full bg-black/50 border border-white/10 rounded-xl py-4 pl-12 pr-6 text-white placeholder-zinc-600 focus:outline-none focus:border-red-500 focus:bg-white/5 transition-all"
                  />
                </div>
                <p className="text-xs text-zinc-500 mt-2">Found in your original Razorpay receipt email.</p>
              </div>

              {error && (
                <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-sm text-red-400">
                  {error}
                </div>
              )}

              <button 
                onClick={handleCancel}
                disabled={isLoading || !subscriptionId}
                className="w-full py-4 bg-red-600 hover:bg-red-500 text-white font-bold rounded-xl transition-all shadow-[0_0_20px_rgba(239,68,68,0.3)] flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="animate-spin" size={18} /> Canceling...
                  </>
                ) : (
                  "Cancel Subscription"
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
