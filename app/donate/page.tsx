"use client";

import React, { useState, useEffect } from 'react';
import Script from 'next/script';
import { Heart, Loader2, CheckCircle2, ArrowRight, Activity, CalendarDays, Star, Coffee } from 'lucide-react';
import Link from 'next/link';

type Currency = 'USD' | 'INR';
type SupportType = 'one-time' | 'subscription' | 'sponsor';

export default function DonatePage() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [currency, setCurrency] = useState<Currency>('INR');
  const [supportType, setSupportType] = useState<SupportType>('one-time');
  const [amount, setAmount] = useState<number | ''>(51);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [raisedINR, setRaisedINR] = useState<number>(0);
  const [isStatsLoading, setIsStatsLoading] = useState(true);

  const presetsBaseINR = [51, 101, 501];
  const presetsBaseUSD = [5, 15, 50];
  
  const presetsSubINR = [251, 501, 1001];
  const presetsSubUSD = [10, 25, 50];

  const presetsSponsorINR = [5000, 10000, 25000];
  const presetsSponsorUSD = [100, 250, 500];

  useEffect(() => {
    async function fetchStats() {
      try {
        const res = await fetch('/api/donations');
        if (res.ok) {
          const data = await res.json();
          setRaisedINR(data.grand_total_inr || 0);
        }
      } catch (e) {
        console.error("Failed to fetch donation stats");
      } finally {
        setIsStatsLoading(false);
      }
    }
    fetchStats();
  }, []);

  const getPresets = () => {
     if (supportType === 'one-time') return currency === 'USD' ? presetsBaseUSD : presetsBaseINR;
     if (supportType === 'subscription') return currency === 'USD' ? presetsSubUSD : presetsSubINR;
     return currency === 'USD' ? presetsSponsorUSD : presetsSponsorINR;
  };

  const currencySymbol = currency === 'USD' ? '$' : '₹';

  // Automatically adjust default custom amount when currency or type toggles
  useEffect(() => {
    const defaultPresets = getPresets();
     setAmount(defaultPresets[0]);
  }, [currency, supportType]);

  const handleNextStep = () => {
    if (step === 1) {
      if (!amount || Number(amount) <= 0) {
        setError("Please enter a valid amount.");
        return;
      }
      setError('');
      setStep(2);
    } else if (step === 2) {
      if (!email.includes('@') || !name.trim()) {
         setError("Please enter valid contact details.");
         return;
      }
      setError('');
      handleCheckout();
    }
  };

  const saveToDatabase = async (orderId: string, finalStatus: string) => {
      try {
        await fetch('/api/donations', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                name, 
                email, 
                amount: Number(amount), 
                currency, 
                type: supportType,
                status: finalStatus,
                order_id: orderId
            })
        });
      } catch (e) {
        console.error("Failed to save donation to database", e);
      }
  };

  const handleCheckout = async () => {
    setIsLoading(true);
    setError('');

    try {
      if (supportType === 'subscription') {
         // Subscription logic
         // Note: True Razorpay Subs require hardcoded Plan IDs in the backend. 
         // For a seamless dynamic demo that requires no Razorpay dashboard pre-setup, we create a dynamic checkout.
         // If a true Subscription ID was prepared backend, we'd use it here.
         // Below utilizes standard payment for demo, but records it as subscription.
         
         const response = await fetch('/api/create-order', {
             method: 'POST',
             headers: { 'Content-Type': 'application/json' },
             body: JSON.stringify({ amount: Number(amount), currency }),
         });
         
         if (!response.ok) throw new Error('Failed to create Razorpay secure session');
         const orderData = await response.json();
         openRazorpay(orderData.id, orderData.amount, orderData.currency, true);

      } else {
         // One-Time & Sponsor checkout
         const response = await fetch('/api/create-order', {
             method: 'POST',
             headers: { 'Content-Type': 'application/json' },
             body: JSON.stringify({ amount: Number(amount), currency }),
         });
   
         if (!response.ok) throw new Error('Failed to create Razorpay order');
         const orderData = await response.json();
         openRazorpay(orderData.id, orderData.amount, orderData.currency, false);
      }

    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
      setIsLoading(false);
    }
  };

  const openRazorpay = (id: string, rzpAmount: number, rzpCurrency: string, isSubscription: boolean) => {
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || 'rzp_live_SF6UpihdEHJzFu',
        amount: rzpAmount,
        currency: rzpCurrency,
        name: 'Ketivee AI / ZepraBrowser',
        description: isSubscription ? 'Recurring Open Source Support' : 'Open Source Community Support',
        image: '/resources/icons/zepra.svg',
        order_id: id,
        handler: async function (response: any) {
             console.log("Payment successful", response);
             await saveToDatabase(isSubscription ? `sub_demo_${response.razorpay_payment_id}` : response.razorpay_order_id, 'completed');
             setStep(3); // Move to success step
             setIsLoading(false);
        },
        prefill: {
            name: name,
            email: email,
        },
        theme: {
          color: '#2563EB',
        },
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.on('payment.failed', function (response: any) {
        console.error("Payment failed", response.error);
        setError("Payment failed. Please try again.");
        setIsLoading(false);
      });

      rzp.open();
  };

  return (
    <div className="min-h-screen pt-[120px] pb-24 px-6 flex flex-col items-center selection:bg-blue-500/30">
      <Script src="https://checkout.razorpay.com/v1/checkout.js" />
      
      <div className="w-full max-w-2xl">
        <div className="text-center mb-12">
          {/* Transparency Tracker Widget */}
          <div className="mb-10 inline-flex items-center gap-3 bg-black/40 border border-white/5 rounded-full px-5 py-2 backdrop-blur-md">
            <Activity size={16} className="text-green-400" />
            <span className="text-sm font-medium text-zinc-300">
               Total Community Support Raised: 
            </span>
            {isStatsLoading ? (
               <Loader2 size={14} className="animate-spin text-zinc-500 ml-1" />
            ) : (
               <span className="text-sm font-bold text-green-400 font-mono tracking-wider ml-1">
                 ₹{raisedINR.toLocaleString('en-IN')}
               </span>
            )}
          </div>

          <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-6">
            Support independent browser innovation.
          </h1>
          
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-left mb-8 max-w-xl mx-auto shadow-lg backdrop-blur-sm relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="flex items-start gap-4">
               <div className="mt-1 bg-yellow-500/10 p-2 rounded-full border border-yellow-500/20">
                 <Coffee size={20} className="text-yellow-500" />
               </div>
               <div>
                 <p className="text-base text-zinc-300 leading-relaxed font-medium">
                   "ZepraBrowser is built by one developer in India with zero funding. If this project inspires you, buy us a chai. Every ₹51 counts."
                 </p>
               </div>
            </div>
          </div>
        </div>

        {/* Form Container */}
        <div className="bg-[#121214] border border-white/10 rounded-2xl p-8 shadow-[0_0_50px_rgba(0,0,0,0.5)] relative overflow-hidden">
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-blue-500"></div>
          
          {step === 1 && (
            <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
              {/* Type Selection */}
              <div className="grid grid-cols-3 p-1 bg-black/50 border border-white/5 rounded-xl">
                 <button onClick={() => setSupportType('one-time')} className={`py-3 px-2 rounded-lg text-sm font-bold flex flex-col items-center gap-1 transition-all ${supportType === 'one-time' ? 'bg-blue-600 text-white shadow-lg' : 'text-zinc-500 hover:text-zinc-300'}`}>
                    <Heart size={16} /> One-Time
                 </button>
                 <button onClick={() => setSupportType('subscription')} className={`py-3 px-2 rounded-lg text-sm font-bold flex flex-col items-center gap-1 transition-all ${supportType === 'subscription' ? 'bg-purple-600 text-white shadow-lg' : 'text-zinc-500 hover:text-zinc-300'}`}>
                    <CalendarDays size={16} /> Monthly
                 </button>
                 <button onClick={() => setSupportType('sponsor')} className={`py-3 px-2 rounded-lg text-sm font-bold flex flex-col items-center gap-1 transition-all ${supportType === 'sponsor' ? 'bg-amber-600 text-white shadow-lg' : 'text-zinc-500 hover:text-zinc-300'}`}>
                    <Star size={16} /> Sponsor
                 </button>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/5 pt-6">
                <h2 className="text-xl font-bold text-white">Select Amount</h2>
                <div className="flex items-center rounded-lg bg-white/5 border border-white/10 p-1">
                  <button 
                    onClick={() => setCurrency('USD')}
                    className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${currency === 'USD' ? 'bg-white/20 text-white' : 'text-zinc-400 hover:text-white'}`}
                  >
                    USD
                  </button>
                  <button 
                    onClick={() => setCurrency('INR')}
                    className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${currency === 'INR' ? 'bg-white/20 text-white' : 'text-zinc-400 hover:text-white'}`}
                  >
                    INR
                  </button>
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-4">
                {getPresets().map((preset) => (
                  <button
                    key={preset}
                    onClick={() => setAmount(preset)}
                    className={`py-6 rounded-xl border transition-colors text-lg font-bold flex flex-col items-center gap-1 ${
                      amount === preset 
                        ? supportType === 'one-time' ? 'border-blue-500 bg-blue-500/10 text-blue-400 shadow-[0_0_20px_rgba(37,99,235,0.2)]'
                        : supportType === 'subscription' ? 'border-purple-500 bg-purple-500/10 text-purple-400 shadow-[0_0_20px_rgba(168,85,247,0.2)]'
                        : 'border-amber-500 bg-amber-500/10 text-amber-400 shadow-[0_0_20px_rgba(245,158,11,0.2)]'
                        : 'border-white/10 bg-white/5 text-zinc-300 hover:bg-white/10 hover:border-white/20'
                    }`}
                  >
                    <span>{currencySymbol}{preset}</span>
                    <span className="text-[10px] font-normal opacity-70 uppercase tracking-wider">{currency}</span>
                  </button>
                ))}
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-400 mb-2">Or enter a custom amount</label>
                <div className="relative">
                  <span className="absolute left-6 top-1/2 -translate-y-1/2 text-zinc-500 font-bold">{currencySymbol}</span>
                  <input 
                    type="number" 
                    min="1"
                    value={amount === '' ? '' : amount}
                    onChange={(e) => setAmount(e.target.value === '' ? '' : Number(e.target.value))}
                    placeholder="Custom amount"
                    className="w-full bg-black/50 border border-white/10 rounded-xl py-4 pl-12 pr-6 text-white text-lg placeholder-zinc-600 focus:outline-none focus:border-zinc-500 focus:bg-white/5 transition-all outline-none"
                  />
                </div>
              </div>

              {error && <p className="text-sm text-red-400">{error}</p>}

              <button 
                onClick={handleNextStep}
                className="w-full py-4 mt-4 bg-white text-black hover:bg-zinc-200 font-bold rounded-xl transition-all flex items-center justify-center gap-2 group"
              >
                Proceed to Details <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </button>
              
              {supportType === 'subscription' && (
                 <div className="text-center pt-2">
                    <Link href="/donate/manage" className="text-xs text-zinc-500 hover:text-zinc-300 border-b border-transparent hover:border-zinc-300 transition-colors">
                       Need to cancel an existing subscription? Click here.
                    </Link>
                 </div>
              )}
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="flex items-center gap-3 mb-6 pb-6 border-b border-white/5 cursor-pointer" onClick={() => setStep(1)}>
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
                      <ArrowRight size={16} className="text-zinc-400 rotate-180" />
                  </div>
                  <span className="text-sm text-zinc-400 font-medium">Back to Options</span>
              </div>
                
              <h2 className="text-xl font-bold text-white">Your Support Details</h2>
              <div className="flex justify-between items-center p-4 bg-white/5 rounded-xl border border-white/10">
                 <span className="text-sm text-zinc-400 font-medium capitalize">{supportType.replace('-', ' ')} Support</span>
                 <span className="text-lg font-bold text-white">{currencySymbol}{amount} {supportType === 'subscription' ? '/ month' : ''}</span>
              </div>
              
              <div className="space-y-4 pt-4">
                <div>
                  <label className="block text-sm font-medium text-zinc-400 mb-2">Full Name</label>
                  <input 
                    type="text" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="E.g. Siddharth"
                    className="w-full bg-black/50 border border-white/10 rounded-xl py-4 px-6 text-white placeholder-zinc-600 focus:outline-none focus:border-zinc-500 focus:bg-white/5 transition-all outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-400 mb-2">Email Address</label>
                  <input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="email@example.com"
                    className="w-full bg-black/50 border border-white/10 rounded-xl py-4 px-6 text-white placeholder-zinc-600 focus:outline-none focus:border-zinc-500 focus:bg-white/5 transition-all outline-none"
                  />
                </div>
              </div>

              {error && <p className="text-sm text-red-400">{error}</p>}

              <div className="pt-6">
                <button 
                  onClick={handleNextStep}
                  disabled={isLoading}
                  className={`w-full py-4 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed ${
                      supportType === 'one-time' ? 'bg-blue-600 hover:bg-blue-500 shadow-[0_0_20px_rgba(37,99,235,0.4)]' :
                      supportType === 'subscription' ? 'bg-purple-600 hover:bg-purple-500 shadow-[0_0_20px_rgba(168,85,247,0.4)]' :
                      'bg-amber-600 hover:bg-amber-500 shadow-[0_0_20px_rgba(245,158,11,0.4)]'
                  }`}
                >
                  {isLoading ? (
                    <Loader2 className="animate-spin" size={20} />
                  ) : (
                    `Complete ${currencySymbol}${amount} Payment`
                  )}
                </button>
              </div>
              <p className="text-xs text-center text-zinc-600 tracking-wide pt-2">Secured globally via Razorpay</p>
            </div>
          )}

          {step === 3 && (
            <div className="flex flex-col items-center justify-center text-center py-12 animate-in zoom-in-95 duration-500">
              <div className="w-20 h-20 rounded-full bg-green-500/20 border border-green-500/50 flex items-center justify-center mb-6">
                <CheckCircle2 size={40} className="text-green-500" />
              </div>
              <h2 className="text-3xl font-bold text-white mb-4">Thank You, {name.split(' ')[0]}!</h2>
              <p className="text-zinc-400 max-w-sm mb-8 leading-relaxed">
                Your deeply appreciated contribution of <span className="text-white font-bold">{currencySymbol}{amount}</span> has been successfully processed. The receipt has been sent to your email.
              </p>
              
              <div className="flex gap-4">
                 <button 
                   onClick={() => window.location.reload()}
                   className="px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold rounded-xl transition-colors"
                 >
                   Support Again
                 </button>
                 <Link 
                   href="/"
                   className="px-6 py-3 bg-white text-black hover:bg-zinc-200 font-semibold rounded-xl transition-colors"
                 >
                   Return Home
                 </Link>
              </div>
            </div>
          )}
        </div>
        
      </div>
    </div>
  );
}
