"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, FileText, MessageSquare, ShoppingBag, User as UserIcon } from 'lucide-react';

export function MobileNav() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const pathname = usePathname();

  useEffect(() => {
    async function fetchSession() {
      try {
        const res = await fetch('/api/auth/me');
        const data = await res.json();
        setUser(data.user || null);
      } catch (err) {
        console.error('Failed to get session:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchSession();
  }, []);

  const handleLogin = () => {
    const authUrl = process.env.NEXT_PUBLIC_AUTH_URL || 'http://localhost:7951/login';
    const redirectParams = typeof window !== 'undefined' ? `?redirect_uri=${encodeURIComponent(window.location.href)}` : '';
    window.location.href = `${authUrl}${redirectParams}`;
  };

  const navItems = [
    { label: 'Home', icon: Home, href: '/' },
    { label: 'Docs', icon: FileText, href: '/docs' },
    { label: 'Community', icon: MessageSquare, href: '/community' },
    { label: 'Blog', icon: FileText, href: '/blog' },
  ];

  return (
    <div className="md:hidden fixed bottom-6 left-4 right-4 z-50 bg-[#09090b]/80 backdrop-blur-2xl border border-white/10 rounded-3xl px-2 py-2 shadow-[0_10px_50px_rgba(0,0,0,0.8)] pb-safe-offset">
      <div className="flex items-center justify-around w-full">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== '/' && pathname?.startsWith(item.href));
          const Icon = item.icon;
          return (
            <Link 
              key={item.href} 
              href={item.href}
              className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all ${
                isActive ? 'text-blue-500 bg-blue-500/10' : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-[10px] mt-1 font-medium">{item.label}</span>
            </Link>
          );
        })}
        
        {/* Profile Item */}
        {!loading && (
          user ? (
            <Link 
              href="/settings"
              className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all ${
                pathname?.startsWith('/settings') ? 'text-blue-500 bg-blue-500/10' : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-[10px] font-bold shadow-inner text-white mb-0.5">
                {user.avatar || <UserIcon size={14} />}
              </div>
              <span className="text-[10px] font-medium">Profile</span>
            </Link>
          ) : (
            <button 
              onClick={handleLogin}
              className="flex flex-col items-center justify-center p-2 rounded-xl transition-all text-zinc-500 hover:text-zinc-300"
            >
              <UserIcon size={20} />
              <span className="text-[10px] mt-1 font-medium">Log In</span>
            </button>
          )
        )}
      </div>
    </div>
  );
}
