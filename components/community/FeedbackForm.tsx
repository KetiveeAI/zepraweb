"use client";

import React, { useState } from 'react';
import { Send, Bug, Lightbulb, Code2, Loader2, CheckCircle2 } from 'lucide-react';

export function FeedbackForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [feedbackType, setFeedbackType] = useState<'Bug Report' | 'Feature Request' | 'Code Contribution'>('Feature Request');
  const [message, setMessage] = useState('');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !message) {
      setError("Email and message are required.");
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, feedbackType, message }),
      });

      if (!res.ok) throw new Error('Failed to submit feedback');
      
      setIsSuccess(true);
      setName('');
      setEmail('');
      setMessage('');
      
    } catch (err: any) {
      setError(err.message || 'Something went wrong.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="flex flex-col items-center justify-center p-8 bg-zinc-900/50 rounded-2xl border border-white/10 text-center animate-in zoom-in-95">
        <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mb-4">
          <CheckCircle2 size={32} className="text-green-500" />
        </div>
        <h3 className="text-2xl font-bold text-white mb-2">Feedback Received</h3>
        <p className="text-zinc-400 mb-6">Thank you for contributing to the Zepra ecosystem. Our core engineering team will review your submission.</p>
        <button 
          onClick={() => setIsSuccess(false)}
          className="px-6 py-2 bg-white/10 hover:bg-white/20 border border-white/10 rounded-lg text-white font-medium transition-colors"
        >
          Submit Another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-zinc-900/40 p-6 md:p-8 rounded-2xl border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
      
      {/* Type Selection */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
        {[
          { type: 'Bug Report', icon: Bug, color: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/30' },
          { type: 'Feature Request', icon: Lightbulb, color: 'text-yellow-400', bg: 'bg-yellow-500/10', border: 'border-yellow-500/30' },
          { type: 'Code Contribution', icon: Code2, color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/30' },
        ].map(({ type, icon: Icon, color, bg, border }) => (
          <button
            key={type}
            type="button"
            onClick={() => setFeedbackType(type as any)}
            className={`flex flex-col items-center gap-2 p-4 rounded-xl border transition-all ${
              feedbackType === type 
                ? `${bg} ${border} shadow-[0_0_15px_rgba(255,255,255,0.05)]` 
                : 'border-white/5 bg-black/40 hover:bg-white/5'
            }`}
          >
            <Icon size={24} className={feedbackType === type ? color : 'text-zinc-500'} />
            <span className={`text-sm font-medium ${feedbackType === type ? 'text-white' : 'text-zinc-400'}`}>
              {type}
            </span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-zinc-400 mb-2">Name (Optional)</label>
          <input 
            type="text" 
            value={name}
            onChange={e => setName(e.target.value)}
            className="w-full bg-black/50 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-blue-500 transition-colors"
            placeholder="Jane Doe"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-zinc-400 mb-2">Email <span className="text-red-400">*</span></label>
          <input 
            type="email" 
            required
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="w-full bg-black/50 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-blue-500 transition-colors"
            placeholder="jane@example.com"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-zinc-400 mb-2">Message <span className="text-red-400">*</span></label>
        <textarea 
          required
          rows={4}
          value={message}
          onChange={e => setMessage(e.target.value)}
          className="w-full bg-black/50 border border-white/10 rounded-xl py-3 px-4 text-white resize-none focus:outline-none focus:border-blue-500 transition-colors"
          placeholder="Describe your issue, feature, or contribution context..."
        />
      </div>

      {feedbackType === 'Code Contribution' && (
        <div className="animate-in slide-in-from-top-4 duration-300 p-5 bg-blue-500/5 border border-blue-500/20 rounded-xl">
          <label className="flex items-center gap-2 text-sm font-medium text-blue-400 mb-3">
             <Code2 size={16} /> Code Contribution Guidelines
          </label>
          <div className="text-zinc-300 text-sm leading-relaxed space-y-3">
            <p>
              Direct code submissions via this form are deprecated to maintain code quality and CI pipeline integrity.
            </p>
            <p>
              To contribute to the Zepra codebase (C++, JS, or UI components), please submit a Pull Request directly to our open-source repository.
            </p>
            <a 
              href="https://github.com/ketiveeai/zepra" 
              target="_blank" 
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-white font-medium transition-colors"
            >
              View GitHub Repository →
            </a>
          </div>
        </div>
      )}

      {error && (
        <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
          <p className="text-sm text-red-400">{error}</p>
        </div>
      )}

      <button 
        type="submit"
        disabled={isSubmitting || !message || !email}
        className="w-full flex items-center justify-center gap-2 py-4 bg-white text-black hover:bg-zinc-200 font-bold rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed group"
      >
        {isSubmitting ? (
          <Loader2 className="animate-spin" size={20} />
        ) : (
          <>
            <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            Submit Feedback
          </>
        )}
      </button>
    </form>
  );
}
