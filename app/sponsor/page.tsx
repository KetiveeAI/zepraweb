"use client";

import React, { useState, useEffect } from 'react';
import Script from 'next/script';
import { Heart, Loader2, CheckCircle2, ArrowRight, Activity, CalendarDays, Star, Coffee, Shield, Award, Medal, Crown, Gem, ShieldCheck, XCircle } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";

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
  const [paymentMethod, setPaymentMethod] = useState<'online' | 'paypal' | 'bank'>('online');
  
  const [payPalClientId, setPayPalClientId] = useState<string | null>(null);
  const [raisedINR, setRaisedINR] = useState<number>(0);
  const [isStatsLoading, setIsStatsLoading] = useState(true);

  useEffect(() => {
    // Fetch PayPal Config
    fetch('/api/paypal/config')
      .then(res => res.json())
      .then(data => {
        if (data.clientId) {
          setPayPalClientId(data.clientId);
        }
      })
      .catch(err => console.error('Failed to load PayPal config:', err));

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

  const presetsBaseINR = [51, 101, 501];
  const presetsBaseUSD = [5, 15, 50];
  
  const presetsSubINR = [251, 501, 1001];
  const presetsSubUSD = [10, 25, 50];

  const presetsSponsorINR = [5000, 10000, 25000];
  const presetsSponsorUSD = [100, 250, 500];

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

  // saveToDatabase removed for security. Backend now handles DB insertion securely.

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
             
             try {
                const verifyRes = await fetch('/api/verify-razorpay', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        razorpay_order_id: response.razorpay_order_id,
                        razorpay_payment_id: response.razorpay_payment_id,
                        razorpay_signature: response.razorpay_signature,
                        name,
                        email,
                        amount: Number(amount),
                        currency: rzpCurrency,
                        type: supportType,
                        isSubscription
                    })
                });
                
                if (verifyRes.ok) {
                    setStep(3); // Move to success step
                } else {
                    setError("Payment verification failed securely. Contact support.");
                }
             } catch (e) {
                setError("Payment verification encountered an error.");
             } finally {
                setIsLoading(false);
             }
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
    <div className="min-h-screen pt-[120px] pb-32 px-6 flex flex-col items-center selection:bg-blue-500/30 relative overflow-hidden bg-[#050508]">
      {/* Dynamic Background Gradients */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#61b3f5]/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] bg-[#ab58c5]/15 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 w-[700px] h-[700px] bg-[#646ff3]/15 rounded-full blur-[180px] pointer-events-none" />
      
      <Script src="https://checkout.razorpay.com/v1/checkout.js" />
      
      <div className="w-full max-w-[1200px] mx-auto relative z-10">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <div className="inline-flex items-center justify-center p-1.5 mb-6 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
            <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-xs font-bold uppercase tracking-wider">Independent Open Source</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6">
            Support independent browser innovation.
          </h1>
          <p className="text-lg md:text-xl text-zinc-400 leading-relaxed">
            ZepraBrowser is built by one developer in India with zero funding. By sponsoring, you help keep the engine running, free from legacy and big tech.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          
          {/* Left Column - Main Form (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            
            {/* Form Container */}
            <div id="payment-form" className="bg-white/[0.03] backdrop-blur-2xl border border-white/10 rounded-3xl p-6 md:p-10 shadow-[0_0_50px_rgba(0,0,0,0.5)] relative overflow-hidden z-20">
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#61b3f5] via-[#646ff3] to-[#da5c92]"></div>
              
              {step === 1 && (
                <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
                  <div className="flex items-center justify-between mb-2">
                    <h2 className="text-2xl font-bold text-white tracking-tight">Make a Contribution</h2>
                  </div>

                  {/* Type Selection */}
                  <div className="grid grid-cols-3 p-1.5 bg-black/60 border border-white/5 rounded-2xl">
                     <button onClick={() => setSupportType('one-time')} className={`py-4 px-2 rounded-xl text-sm font-bold flex flex-col items-center gap-2 transition-all ${supportType === 'one-time' ? 'bg-gradient-to-b from-[#61b3f5] to-[#646ff3] text-white shadow-[0_0_20px_rgba(97,179,245,0.4)] scale-[1.02]' : 'text-zinc-500 hover:text-zinc-300 hover:bg-white/5'}`}>
                        <Heart size={20} /> One-Time
                     </button>
                     <button onClick={() => setSupportType('subscription')} className={`py-4 px-2 rounded-xl text-sm font-bold flex flex-col items-center gap-2 transition-all ${supportType === 'subscription' ? 'bg-gradient-to-b from-[#646ff3] to-[#ab58c5] text-white shadow-[0_0_20px_rgba(100,111,243,0.4)] scale-[1.02]' : 'text-zinc-500 hover:text-zinc-300 hover:bg-white/5'}`}>
                        <CalendarDays size={20} /> Monthly
                     </button>
                     <button onClick={() => setSupportType('sponsor')} className={`py-4 px-2 rounded-xl text-sm font-bold flex flex-col items-center gap-2 transition-all ${supportType === 'sponsor' ? 'bg-gradient-to-b from-[#ab58c5] to-[#da5c92] text-white shadow-[0_0_20px_rgba(218,92,146,0.4)] scale-[1.02]' : 'text-zinc-500 hover:text-zinc-300 hover:bg-white/5'}`}>
                        <Star size={20} /> Sponsor
                     </button>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/5 pt-8">
                    <h3 className="text-lg font-bold text-zinc-300 tracking-tight">Select Amount</h3>
                    <div className="flex items-center rounded-xl bg-black/50 border border-white/10 p-1">
                      <button 
                        onClick={() => setCurrency('USD')}
                        className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${currency === 'USD' ? 'bg-white/10 text-white shadow-sm' : 'text-zinc-500 hover:text-white'}`}
                      >
                        USD
                      </button>
                      <button 
                        onClick={() => setCurrency('INR')}
                        className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${currency === 'INR' ? 'bg-white/10 text-white shadow-sm' : 'text-zinc-500 hover:text-white'}`}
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
                        className={`py-8 rounded-2xl border transition-all duration-300 text-2xl font-bold flex flex-col items-center gap-1.5 relative overflow-hidden group ${
                          amount === preset 
                            ? supportType === 'one-time' ? 'border-[#61b3f5] bg-[#61b3f5]/10 text-[#61b3f5] shadow-[0_0_30px_rgba(97,179,245,0.2)] scale-[1.02]'
                            : supportType === 'subscription' ? 'border-[#646ff3] bg-[#646ff3]/10 text-[#646ff3] shadow-[0_0_30px_rgba(100,111,243,0.2)] scale-[1.02]'
                            : 'border-[#da5c92] bg-[#da5c92]/10 text-[#da5c92] shadow-[0_0_30px_rgba(218,92,146,0.2)] scale-[1.02]'
                            : 'border-white/5 bg-white/[0.02] text-zinc-300 hover:bg-white/5 hover:border-white/20'
                        }`}
                      >
                        {amount === preset && <div className="absolute inset-0 bg-white/5 pointer-events-none" />}
                        <span>{currencySymbol}{preset.toLocaleString()}</span>
                        <span className="text-[11px] font-medium opacity-60 uppercase tracking-widest">{currency}</span>
                      </button>
                    ))}
                  </div>

                  <div>
                    <div className="relative">
                      <span className="absolute left-6 top-1/2 -translate-y-1/2 text-zinc-500 font-bold text-xl">{currencySymbol}</span>
                      <input 
                        type="number" 
                        min="1"
                        value={amount === '' ? '' : amount}
                        onChange={(e) => setAmount(e.target.value === '' ? '' : Number(e.target.value))}
                        placeholder="Or enter a custom amount"
                        className="w-full bg-black/60 border border-white/10 rounded-2xl py-6 pl-14 pr-6 text-white text-xl placeholder-zinc-600 focus:outline-none focus:border-white/30 focus:bg-white/5 transition-all outline-none shadow-inner"
                      />
                    </div>
                  </div>

                  {error && <p className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 p-4 rounded-xl flex items-center gap-3"><XCircle size={18}/> {error}</p>}

                  <button 
                    onClick={handleNextStep}
                    className="w-full py-6 mt-4 bg-white text-black hover:bg-zinc-200 font-bold text-lg rounded-2xl transition-all duration-300 flex items-center justify-center gap-3 group shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)]"
                  >
                    Proceed to Details <ArrowRight size={20} className="transition-transform group-hover:translate-x-1.5" />
                  </button>
                  
                  {supportType === 'subscription' && (
                     <div className="text-center pt-4">
                        <Link href="/sponsor/manage" className="text-sm text-zinc-500 hover:text-zinc-300 border-b border-transparent hover:border-zinc-300 transition-colors">
                           Need to cancel an existing subscription? Click here.
                        </Link>
                     </div>
                  )}
                </div>
              )}

              {step === 2 && (
                <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
                  <div className="flex items-center gap-4 mb-8 pb-8 border-b border-white/5 cursor-pointer group" onClick={() => setStep(1)}>
                      <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors border border-white/5">
                          <ArrowRight size={18} className="text-zinc-400 rotate-180 group-hover:-translate-x-0.5 transition-transform" />
                      </div>
                      <span className="text-sm text-zinc-400 font-medium group-hover:text-white transition-colors">Back to Options</span>
                  </div>
                    
                  <h2 className="text-3xl font-bold text-white tracking-tight">Your Details</h2>
                  <div className="flex justify-between items-center p-6 bg-white/5 rounded-2xl border border-white/10 shadow-inner">
                     <span className="text-base text-zinc-400 font-semibold capitalize">{supportType.replace('-', ' ')} Support</span>
                     <span className="text-3xl font-bold text-white tracking-wide">{currencySymbol}{amount.toLocaleString()} <span className="text-base font-normal text-zinc-500">{supportType === 'subscription' ? '/ month' : ''}</span></span>
                  </div>
                  
                  <div className="space-y-6 pt-4">
                    <div>
                      <label className="block text-sm font-semibold text-zinc-400 mb-3 ml-1">Full Name</label>
                      <input 
                        type="text" 
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Siddharth"
                        className="w-full bg-black/60 border border-white/10 rounded-2xl py-5 px-6 text-white text-lg placeholder-zinc-700 focus:outline-none focus:border-white/30 focus:bg-white/5 transition-all outline-none shadow-inner"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-zinc-400 mb-3 ml-1">Email Address</label>
                      <input 
                        type="email" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="email@example.com"
                        className="w-full bg-black/60 border border-white/10 rounded-2xl py-5 px-6 text-white text-lg placeholder-zinc-700 focus:outline-none focus:border-white/30 focus:bg-white/5 transition-all outline-none shadow-inner"
                      />
                    </div>
                  </div>

                  {error && <p className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 p-4 rounded-xl flex items-center gap-3"><XCircle size={18}/> {error}</p>}

                  <div className="pt-2">
                    <label className="block text-sm font-semibold text-zinc-400 mb-3 ml-1">Payment Method</label>
                    <div className="grid grid-cols-3 p-1.5 bg-black/60 border border-white/5 rounded-2xl mb-2">
                      <button 
                        onClick={() => setPaymentMethod('online')} 
                        className={`py-3 rounded-xl text-xs md:text-sm font-bold transition-all ${paymentMethod === 'online' ? 'bg-white/10 text-white shadow-sm' : 'text-zinc-500 hover:text-zinc-300 hover:bg-white/5'}`}
                      >
                        Card / UPI
                      </button>
                      <button 
                        onClick={() => setPaymentMethod('paypal')} 
                        className={`py-3 rounded-xl text-xs md:text-sm font-bold transition-all flex items-center justify-center gap-1 ${paymentMethod === 'paypal' ? 'bg-[#0070ba]/20 text-[#0070ba] shadow-sm border border-[#0070ba]/30' : 'text-zinc-500 hover:text-zinc-300 hover:bg-white/5'}`}
                      >
                        PayPal
                      </button>
                      <button 
                        onClick={() => setPaymentMethod('bank')} 
                        className={`py-3 rounded-xl text-xs md:text-sm font-bold transition-all ${paymentMethod === 'bank' ? 'bg-white/10 text-white shadow-sm' : 'text-zinc-500 hover:text-zinc-300 hover:bg-white/5'}`}
                      >
                        Bank Transfer
                      </button>
                    </div>
                  </div>

                  {paymentMethod === 'bank' ? (
                     <div className="bg-black/40 border border-white/5 rounded-2xl p-6 text-sm text-zinc-300 mt-6 shadow-inner">
                        <p className="mb-4 text-center md:text-left">Please transfer <span className="text-white font-bold">{currencySymbol}{amount.toLocaleString()}</span> to the following bank account or scan the UPI QR code:</p>
                        
                        <div className="flex flex-col md:flex-row gap-6 items-center md:items-stretch">
                          {/* QR Code */}
                          <div className="bg-white p-3 rounded-2xl shrink-0 flex items-center justify-center shadow-lg border border-white/10">
                            <Image src="/resources/ketiveeupi.svg" alt="UPI QR Code" width={140} height={140} className="w-32 h-32 md:w-[140px] md:h-[140px]" />
                          </div>

                          {/* Bank Details */}
                          <div className="space-y-3 font-mono text-xs md:text-sm bg-black/50 p-5 rounded-2xl border border-white/5 w-full flex-1 flex flex-col justify-center">
                             <div className="flex justify-between border-b border-white/5 pb-2.5">
                               <span className="text-zinc-500">Account Name:</span>
                               <span className="text-white font-bold">Mr. Anurag Kumar</span>
                             </div>
                             <div className="flex justify-between border-b border-white/5 pb-2.5">
                               <span className="text-zinc-500">Account Number:</span>
                               <span className="text-white font-bold tracking-wider">42374065506</span>
                             </div>
                             <div className="flex justify-between border-b border-white/5 pb-2.5">
                               <span className="text-zinc-500">IFSC / Swift Code:</span>
                               <span className="text-white font-bold tracking-wider">SBIN0015602</span>
                             </div>
                             <div className="flex justify-between pt-0.5">
                               <span className="text-zinc-500">Branch:</span>
                               <span className="text-white font-bold uppercase">CHAILAHA</span>
                             </div>
                          </div>
                        </div>
                        <p className="mt-6 text-xs text-zinc-500 leading-relaxed">
                          Once your transfer is complete, please email the transaction receipt to <a href="mailto:contact@ketivee.com" className="text-blue-400 hover:underline">contact@ketivee.com</a> to confirm your sponsorship.
                        </p>
                        
                        <button 
                          onClick={() => setStep(3)}
                          className="w-full mt-6 py-4 bg-white/10 hover:bg-white/20 border border-white/10 text-white font-bold rounded-xl transition-colors shadow-sm"
                        >
                          I Have Completed the Transfer
                        </button>
                     </div>
                  ) : paymentMethod === 'paypal' ? (
                     <div className="pt-4 z-50 relative">
                        {payPalClientId ? (
                           <PayPalScriptProvider options={{ 
                              clientId: payPalClientId, 
                              currency: currency === 'INR' ? 'USD' : currency, 
                              intent: "capture" 
                           }}>
                           <PayPalButtons 
                               style={{ layout: "vertical", shape: "rect", color: "blue", label: "pay" }}
                               createOrder={async (data, actions) => {
                                   try {
                                       const payPalAmount = currency === 'INR' ? (Number(amount) / 83).toFixed(2) : amount;
                                       const res = await fetch("/api/paypal/create-order", {
                                           method: "POST",
                                           headers: { "Content-Type": "application/json" },
                                           body: JSON.stringify({ amount: payPalAmount, currency: currency === 'INR' ? 'USD' : currency })
                                       });
                                       const order = await res.json();
                                       if (order.id) return order.id;
                                       else throw new Error("Failed to create order");
                                   } catch (err) {
                                       setError("PayPal checkout failed. Please try another method.");
                                       return "";
                                   }
                               }}
                               onApprove={async (data, actions) => {
                                   try {
                                       setIsLoading(true);
                                       const payPalAmount = currency === 'INR' ? (Number(amount) / 83).toFixed(2) : amount;
                                       const res = await fetch("/api/paypal/capture-order", {
                                           method: "POST",
                                           headers: { "Content-Type": "application/json" },
                                           body: JSON.stringify({ 
                                              orderID: data.orderID,
                                              name,
                                              email,
                                              amount: payPalAmount,
                                              currency: currency === 'INR' ? 'USD' : currency,
                                              type: supportType
                                           })
                                       });
                                       const orderData = await res.json();
                                       if (orderData.status === "COMPLETED") {
                                           setStep(3);
                                       } else {
                                           setError("Payment capture failed. Please contact support.");
                                       }
                                   } catch (err) {
                                       setError("PayPal capture failed. Please try again.");
                                   } finally {
                                       setIsLoading(false);
                                   }
                               }}
                               onError={(err) => {
                                   console.error("PayPal Error:", err);
                                   setError("PayPal button failed to load or process payment. Please check your connection.");
                               }}
                           />
                        </PayPalScriptProvider>
                        ) : (
                           <div className="flex justify-center items-center py-10">
                              <Loader2 className="animate-spin text-zinc-500 w-8 h-8" />
                           </div>
                        )}
                        <p className="text-xs text-center text-zinc-600 font-semibold tracking-widest uppercase pt-6 flex items-center justify-center gap-2">
                          <ShieldCheck size={16} className="text-[#0070ba]/70" /> Secured globally via PayPal
                        </p>
                     </div>
                  ) : (
                    <div className="pt-4">
                      <button 
                        onClick={handleNextStep}
                        disabled={isLoading}
                        className={`w-full py-6 text-white font-bold text-xl rounded-2xl transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed ${
                            supportType === 'one-time' ? 'bg-gradient-to-r from-[#61b3f5] to-[#646ff3] shadow-[0_0_30px_rgba(97,179,245,0.4)] hover:shadow-[0_0_40px_rgba(97,179,245,0.6)]' :
                            supportType === 'subscription' ? 'bg-gradient-to-r from-[#646ff3] to-[#ab58c5] shadow-[0_0_30px_rgba(100,111,243,0.4)] hover:shadow-[0_0_40px_rgba(100,111,243,0.6)]' :
                            'bg-gradient-to-r from-[#ab58c5] to-[#da5c92] shadow-[0_0_30px_rgba(218,92,146,0.4)] hover:shadow-[0_0_40px_rgba(218,92,146,0.6)]'
                        }`}
                      >
                        {isLoading ? (
                          <Loader2 className="animate-spin" size={28} />
                        ) : (
                          `Complete Payment`
                        )}
                      </button>
                      <p className="text-xs text-center text-zinc-600 font-semibold tracking-widest uppercase pt-6 flex items-center justify-center gap-2">
                        <ShieldCheck size={16} className="text-green-500/70" /> Secured globally via Razorpay
                      </p>
                    </div>
                  )}
                </div>
              )}

              {step === 3 && (
                <div className="flex flex-col items-center justify-center text-center py-20 animate-in zoom-in-95 duration-700">
                  <div className="relative mb-10">
                    <div className="absolute inset-0 bg-green-500/20 rounded-full blur-2xl animate-pulse" />
                    <div className="relative w-32 h-32 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center">
                      <CheckCircle2 size={64} className="text-green-400" />
                    </div>
                  </div>
                  <h2 className="text-5xl font-bold text-white mb-6 tracking-tight">Thank You!</h2>
                  <p className="text-xl text-zinc-400 max-w-md mx-auto mb-12 leading-relaxed">
                    Your contribution of <span className="text-white font-bold">{currencySymbol}{amount.toLocaleString()}</span> was successful. The receipt has been sent to your email.
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto">
                     <button 
                       onClick={() => window.location.reload()}
                       className="px-8 py-5 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold rounded-2xl transition-colors w-full sm:w-auto text-lg"
                     >
                       Support Again
                     </button>
                     <Link 
                       href="/"
                       className="px-8 py-5 bg-white text-black hover:bg-zinc-200 font-bold rounded-2xl transition-colors w-full sm:w-auto shadow-[0_0_30px_rgba(255,255,255,0.2)] text-lg"
                     >
                       Return Home
                     </Link>
                  </div>
                </div>
              )}
            </div>
            
            {/* Our Sponsors (Bottom of Left Column) */}
            <div className="mt-8">
              <h3 className="text-2xl font-bold text-white mb-6 tracking-tight flex items-center gap-3">
                <Star className="text-yellow-500" size={24} /> Our Sponsors
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                {[
                  { name: 'Platinum', color: '#E5E4E2' },
                  { name: 'Gold', color: '#FFD700' },
                  { name: 'Silver', color: '#C0C0C0' },
                  { name: 'Bronze', color: '#CD7F32' },
                  { name: 'Copper', color: '#B87333' },
                ].map((tier, i) => (
                  <div key={i} className={`group bg-white/[0.02] backdrop-blur-md border border-white/5 hover:border-white/10 transition-colors rounded-3xl p-5 min-h-[140px] flex flex-col items-center justify-center relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-gradient-to-b from-white/[0.02] to-transparent pointer-events-none" />
                    
                    <div className="flex flex-col items-center justify-center relative z-10 gap-3 opacity-40 group-hover:opacity-80 transition-opacity w-full h-full">
                      <div className="w-10 h-10 rounded-full border border-dashed flex items-center justify-center" style={{ borderColor: tier.color, backgroundColor: `${tier.color}05` }}>
                        <span style={{ color: tier.color }} className="text-xl leading-none mb-0.5">+</span>
                      </div>
                      <span className="text-xs uppercase tracking-widest font-semibold" style={{ color: tier.color }}>{tier.name}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column - Stats & Tiers (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Transparency Tracker Widget */}
            <div className="bg-white/[0.03] backdrop-blur-2xl border border-white/10 rounded-3xl p-8 relative overflow-hidden group shadow-lg">
              <div className="absolute top-0 right-0 p-3 opacity-10 pointer-events-none">
                <Activity size={100} />
              </div>
              <div className="flex items-center gap-3 mb-6 relative z-10">
                <div className="w-10 h-10 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center">
                  <Activity size={20} className="text-green-400" />
                </div>
                <h3 className="text-lg font-bold text-white">Live Transparency</h3>
              </div>
              
              <div className="mb-4">
                <span className="block text-sm text-zinc-400 mb-2 font-medium">Total Community Support Raised</span>
                {isStatsLoading ? (
                   <div className="flex items-center gap-3">
                     <Loader2 size={24} className="animate-spin text-zinc-500" />
                     <span className="text-2xl font-bold text-zinc-500">Calculating...</span>
                   </div>
                ) : (
                   <div className="flex items-baseline gap-2">
                     <span className="text-4xl font-black text-white tracking-tighter">₹{raisedINR.toLocaleString('en-IN')}</span>
                     <span className="text-sm font-bold text-green-400">INR</span>
                   </div>
                )}
              </div>
              <p className="text-sm text-zinc-500 leading-relaxed border-t border-white/5 pt-4">
                Every rupee is directly invested back into server costs, developer hours, and open-source bounties.
              </p>
            </div>

            {/* Sponsorship Tiers Stack */}
            <div className="bg-white/[0.02] backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-8 shadow-lg">
              <h3 className="text-xl font-bold text-white mb-6 tracking-tight flex items-center gap-3">
                <Gem className="text-purple-400" size={20} /> Select a Tier
              </h3>
              
              <div className="flex flex-col gap-3">
                {[
                  { name: 'Platinum', icon: <Gem size={20} strokeWidth={2.5} />, min: 100000, color: '#E5E4E2', glow: 'rgba(229,228,226,0.2)' },
                  { name: 'Gold', icon: <Crown size={20} strokeWidth={2.5} />, min: 50000, color: '#FFD700', glow: 'rgba(255,215,0,0.2)' },
                  { name: 'Silver', icon: <Medal size={20} strokeWidth={2.5} />, min: 10000, color: '#C0C0C0', glow: 'rgba(192,192,192,0.2)' },
                  { name: 'Bronze', icon: <Award size={20} strokeWidth={2.5} />, min: 5000, color: '#CD7F32', glow: 'rgba(205,127,50,0.2)' },
                  { name: 'Copper', icon: <Shield size={20} strokeWidth={2.5} />, min: 1000, color: '#B87333', glow: 'rgba(184,115,51,0.2)' },
                ].map((tier, i) => (
                  <button 
                    key={i}
                    onClick={() => {
                      setSupportType('sponsor');
                      setCurrency('USD');
                      setAmount(tier.min);
                      const formElement = document.getElementById('payment-form');
                      if (formElement) {
                        const y = formElement.getBoundingClientRect().top + window.scrollY - 100;
                        window.scrollTo({ top: y, behavior: 'smooth' });
                      }
                    }}
                    className={`relative flex items-center gap-5 p-4 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/20 transition-all duration-300 group ${amount === tier.min && supportType === 'sponsor' ? 'border-white/30 bg-white/[0.08]' : ''}`}
                  >
                    {/* Icon Box */}
                    <div className="w-14 h-14 rounded-xl flex items-center justify-center shrink-0 border relative z-10 transition-transform group-hover:scale-105" style={{ backgroundColor: `${tier.color}15`, borderColor: `${tier.color}30` }}>
                      <div className="absolute inset-0 rounded-xl blur-md opacity-50" style={{ backgroundColor: `${tier.color}30` }}></div>
                      <div className="relative z-10" style={{ color: tier.color, filter: `drop-shadow(0 0 8px ${tier.color})` }}>{tier.icon}</div>
                    </div>

                    <div className="text-left flex-1 relative z-10">
                      <span className="block font-bold text-lg mb-0.5 tracking-tight" style={{ color: tier.color }}>{tier.name}</span>
                      <span className="block text-sm font-semibold text-zinc-400">${tier.min.toLocaleString()}+</span>
                    </div>

                    <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center bg-black/50 group-hover:bg-white text-zinc-500 group-hover:text-black transition-colors shrink-0">
                      <ArrowRight size={14} className="group-hover:-rotate-45 transition-transform" />
                    </div>
                  </button>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
