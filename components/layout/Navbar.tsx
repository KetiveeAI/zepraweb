"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Download, Github, Menu, X } from 'lucide-react';
import clsx from 'clsx';

const PAGES = [
  { href: '/testimonial', name: 'About' },
  { href: '/understand', name: 'How it works' },
  { href: '/docs', name: 'Docs' },
  { href: '/blog', name: 'Blog' },
  { href: '/community', name: 'Community' },
  { href: '/sponsor', name: 'Sponsor' },
];
const SOURCE = 'https://github.com/ketiveezepra/Zepra';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const here = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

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
        ? "bg-night/80 backdrop-blur-xl border-white/10 py-3" 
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
              Zepra<span className="text-blossom">Browser</span>
            </span>
          </Link>
          
          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-7 text-sm font-medium text-violet-200">
            {PAGES.map(({ href, name }) => (
              <Link key={href} href={href} aria-current={here(href) ? 'page' : undefined} className="whitespace-nowrap hover:text-white aria-[current]:text-cream transition-colors">{name}</Link>
            ))}
          </div>
        </div>

        {/* Desktop Buttons */}
        <div className="hidden lg:flex items-center gap-4">
          <a href={SOURCE} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-3 py-2 text-violet-100 hover:text-white text-sm font-medium transition-colors">
            <Github size={16} aria-hidden="true" /> GitHub
          </a>
          <Link href="/download" aria-current={here('/download') ? 'page' : undefined} className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-cream text-night hover:bg-white text-sm font-semibold whitespace-nowrap transition-colors">
            <Download size={16} aria-hidden="true" /> Download
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="lg:hidden text-white p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? 'Close the menu' : 'Open the menu'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-night border-b border-white/10 py-4 px-6 flex flex-col gap-4 shadow-2xl">
          {PAGES.map(({ href, name }) => (
            <Link key={href} href={href} onClick={() => setMobileMenuOpen(false)} aria-current={here(href) ? 'page' : undefined} className="text-violet-100 hover:text-white aria-[current]:text-cream py-2 font-medium">{name}</Link>
          ))}
          <a href={SOURCE} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-violet-100 hover:text-white py-2 font-medium">
            <Github size={16} aria-hidden="true" /> GitHub
          </a>
          <Link href="/download" onClick={() => setMobileMenuOpen(false)} className="flex items-center justify-center gap-2 w-full px-5 py-3 rounded-xl bg-cream text-night font-semibold">
            <Download size={16} aria-hidden="true" /> Download
          </Link>
        </div>
      )}
    </nav>
  );
}
