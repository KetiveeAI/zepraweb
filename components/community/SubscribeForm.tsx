"use client";

import React, { useState } from 'react';
import { Mail, ArrowRight, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

export function SubscribeForm() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    setStatus('loading');
    
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      
      const data = await res.json();
      
      if (res.ok) {
        setStatus('success');
        setMessage('Welcome to the Ketivee Community!');
        setEmail('');
      } else {
        setStatus('error');
        setMessage(data.error || 'Something went wrong. Please try again.');
      }
    } catch (err) {
      setStatus('error');
      setMessage('Network error. Please try again later.');
    }
  };

  return (
    <div className="w-full max-w-md mt-8">
      <form onSubmit={handleSubmit} className="relative flex items-center">
        <Mail className="absolute left-4 text-zinc-500" size={20} />
        <input 
          type="email" 
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email to join..."
          required
          disabled={status === 'loading' || status === 'success'}
          className="w-full pl-12 pr-32 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all disabled:opacity-50"
        />
        <button 
          type="submit"
          disabled={status === 'loading' || status === 'success'}
          className="absolute right-2 px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-lg transition-colors flex items-center gap-2 disabled:opacity-50 disabled:hover:bg-blue-600"
        >
          {status === 'loading' ? <Loader2 size={18} className="animate-spin" /> : <span>Join <ArrowRight size={16} className="inline ml-1" /></span>}
        </button>
      </form>

      {status === 'success' && (
        <div className="mt-4 flex items-center gap-2 text-green-400 text-sm bg-green-500/10 px-4 py-3 rounded-lg border border-green-500/20">
          <CheckCircle size={16} /> {message}
        </div>
      )}
      
      {status === 'error' && (
        <div className="mt-4 flex items-center gap-2 text-red-400 text-sm bg-red-500/10 px-4 py-3 rounded-lg border border-red-500/20">
          <AlertCircle size={16} /> {message}
        </div>
      )}
    </div>
  );
}
