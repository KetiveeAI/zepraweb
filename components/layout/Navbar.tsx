"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Star, Download, ExternalLink, Menu, X } from 'lucide-react';
import clsx from 'clsx';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (pathname === '/testimonial') {
      e.preventDefault();
      const element = document.getElementById(id);
      if (element) {
        const y = element.getBoundingClientRect().top + window.scrollY - 80; // 80px offset for navbar
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
      setMobileMenuOpen(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={clsx(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
      scrolled 
        ? "bg-[#09090b]/80 backdrop-blur-xl border-white/10 py-3" 
        : "bg-transparent border-transparent py-5"
    )}>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-8 flex items-center justify-between">
        
        {/* Logo */}
        <div className="flex items-center gap-12">
          <Link href="/" className="flex items-center gap-3 group">
            <Image 
              src="/resources/icons/zepra.svg" 
              alt="Zepra Logo" 
              width={28} 
              height={28} 
              className="group-hover:scale-110 transition-transform duration-300"
            />
            <span className="text-xl font-bold tracking-tight text-white">
              Zepra<span className="text-blue-500">Browser</span>
            </span>
          </Link>
          
          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-8 text-sm font-medium text-zinc-400">
            <Link href="/testimonial" className="hover:text-white transition-colors">About</Link>
            <Link href="/testimonial#architecture" onClick={(e) => handleScrollTo(e, 'architecture')} className="hover:text-white transition-colors">Architecture</Link>
            <Link href="/testimonial#engine" onClick={(e) => handleScrollTo(e, 'engine')} className="hover:text-white transition-colors">Engine</Link>
            <Link href="/docs" className="hover:text-white transition-colors">Docs</Link>
            <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
            <Link href="/sponsor" className="hover:text-white transition-colors text-blue-400 font-semibold flex items-center gap-1">Sponsors</Link>
            <a href="https://github.com/ketiveezepra/Zepra" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-white transition-colors">
              GitHub <ExternalLink size={14} />
            </a>
          </div>
        </div>

        {/* Desktop Buttons */}
        <div className="hidden lg:flex items-center gap-4">
          <a 
            href="https://github.com/ketiveezepra/Zepra"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white text-sm font-medium transition-all"
          >
            <Star size={16} />
            Star
          </a>
          
          <Link href="/download" className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white text-sm font-semibold shadow-[0_0_20px_rgba(147,51,234,0.3)] transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(147,51,234,0.5)]">
            <Download size={16} />
            Get the beta
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="lg:hidden text-white p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-[#09090b] border-b border-white/10 py-4 px-6 flex flex-col gap-4 shadow-2xl">
          <Link href="/testimonial" className="text-zinc-300 hover:text-white py-2 text-sm font-medium" onClick={() => setMobileMenuOpen(false)}>About</Link>
          <Link href="/testimonial#architecture" className="text-zinc-300 hover:text-white py-2 text-sm font-medium" onClick={(e) => handleScrollTo(e, 'architecture')}>Architecture</Link>
          <Link href="/testimonial#engine" className="text-zinc-300 hover:text-white py-2 text-sm font-medium" onClick={(e) => handleScrollTo(e, 'engine')}>Engine</Link>
          <Link href="/docs" className="text-zinc-300 hover:text-white py-2 text-sm font-medium" onClick={() => setMobileMenuOpen(false)}>Docs</Link>
          <Link href="/blog" className="text-zinc-300 hover:text-white py-2 text-sm font-medium" onClick={() => setMobileMenuOpen(false)}>Blog</Link>
          <Link href="/sponsor" className="text-blue-400 font-semibold hover:text-blue-300 py-2 text-sm" onClick={() => setMobileMenuOpen(false)}>Sponsors</Link>
          <a href="https://github.com/ketiveezepra/Zepra" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-zinc-300 hover:text-white py-2 text-sm font-medium">
            GitHub <ExternalLink size={16} />
          </a>
          <div className="h-[1px] bg-white/10 my-2"></div>
          <Link href="/download" onClick={() => setMobileMenuOpen(false)} className="flex items-center justify-center gap-2 w-full px-5 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white text-sm font-semibold">
            <Download size={16} />
            Get the beta
          </Link>
        </div>
      )}
    </nav>
  );
}
