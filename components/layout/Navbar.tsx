"use client";

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Github, LogIn, LogOut, Settings, User as UserIcon, ShieldAlert } from 'lucide-react';
import { useClickAway } from 'react-use';
import { SearchSimulation } from '../ui/SearchSimulation';

export function Navbar() {
  const [user, setUser] = useState<any>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useClickAway(dropdownRef, () => setDropdownOpen(false));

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

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      setUser(null);
      setDropdownOpen(false);
      window.location.reload();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 lg:px-8 py-4 backdrop-blur-xl bg-black/50 border-b border-white/5">
      <div className="flex items-center gap-10">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/resources/icons/zepra.svg" alt="Zepra Logo" width={32} height={32} />
          <span className="text-xl md:text-2xl font-bold tracking-tighter text-white">
            Zepra<span className="text-blue-500">Browser</span>
          </span>
        </Link>
        
        <div className="hidden lg:flex gap-5 text-sm font-medium text-zinc-300">
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <Link href="/dev" className="hover:text-white transition-colors">Architecture</Link>
          <Link href="/docs" className="hover:text-white transition-colors">Documentation</Link>
          <Link href="/community" className="hover:text-white transition-colors">Community</Link>
          <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
        </div>
      </div>
      
      {/* Animated Ketivee Search inside Navbar */}
      <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 hidden xl:block">
        <SearchSimulation />
      </div>

      {/* Auth / Profile Area */}
      <div className="hidden md:flex items-center gap-4 min-w-[100px] justify-end relative" ref={dropdownRef}>
        <a href="https://github.com/KetiveeAI/zepra" target="_blank" rel="noopener noreferrer" className="hidden lg:flex items-center gap-2 text-sm font-medium text-zinc-300 hover:text-white transition-colors mr-2">
          <Github size={16} /> GitHub
        </a>
        <div className="w-[1px] h-4 bg-white/20 hidden lg:block mr-2"></div>
        
        {!loading && (
          user ? (
            <div>
              <button 
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-2 bg-white/5 hover:bg-white/10 text-white pl-2 pr-4 py-1.5 rounded-full transition-colors font-medium text-sm border border-white/5"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-xs font-bold shadow-inner flex-shrink-0">
                  {user.avatar}
                </div>
                <span className="truncate max-w-[100px]">{user.name}</span>
              </button>
              
              {dropdownOpen && (
                <div className="absolute right-0 top-full mt-2 w-56 bg-[#121214] border border-white/10 rounded-2xl shadow-2xl p-2 animate-in fade-in slide-in-from-top-2 z-50">
                  <div className="px-3 py-2 border-b border-white/5 mb-2">
                    <p className="text-sm font-medium text-white line-clamp-1">{user.name}</p>
                    <p className="text-xs text-zinc-400 line-clamp-1">{user.email}</p>
                  </div>
                  
                  <Link 
                    href="/community" 
                    onClick={() => setDropdownOpen(false)}
                    className="flex flex-col text-left w-full px-3 py-2 text-sm text-zinc-300 hover:bg-white/5 hover:text-white rounded-xl transition-colors mb-1"
                  >
                    <div className="flex items-center gap-2"><UserIcon size={16} /> Community Profile</div>
                  </Link>
                  
                  <Link 
                    href="/settings"
                    onClick={() => setDropdownOpen(false)}
                    className="flex flex-col text-left w-full px-3 py-2 text-sm text-zinc-300 hover:bg-white/5 hover:text-white rounded-xl transition-colors mb-1"
                  >
                    <div className="flex items-center gap-2"><Settings size={16} /> Account Settings</div>
                  </Link>

                  {user.email?.endsWith('@ketivee.com') && (
                    <Link 
                      href="/admin"
                      onClick={() => setDropdownOpen(false)}
                      className="flex flex-col text-left w-full px-3 py-2 text-sm text-emerald-400 hover:bg-emerald-500/10 rounded-xl transition-colors mb-1 font-medium"
                    >
                      <div className="flex items-center gap-2"><ShieldAlert size={16} /> Admin Dashboard</div>
                    </Link>
                  )}

                  <button 
                    onClick={handleLogout}
                    className="flex items-center gap-2 w-full px-3 py-2 text-sm text-red-400 hover:bg-red-500/10 hover:text-red-300 rounded-xl transition-colors mt-1"
                  >
                    <LogOut size={16} /> Log Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button 
              onClick={handleLogin}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-xl transition-all font-semibold text-sm shadow-[0_0_15px_rgba(37,99,235,0.4)]"
            >
              <LogIn size={16} /> Log In
            </button>
          )
        )}
      </div>
    </nav>
  );
}
