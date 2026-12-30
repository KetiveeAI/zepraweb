import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Mail, Github, Globe, Twitter, Youtube, Linkedin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-night pt-16 pb-8 px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-6 gap-8 md:gap-12">
        
        <div className="col-span-2 md:col-span-2 mb-4 md:mb-0">
          <div className="flex items-center gap-3 mb-4">
            <Image src="/resources/icons/zepra.svg" alt="Zepra Logo" width={32} height={32} />
            <h3 className="text-2xl font-bold tracking-tighter text-white">
              Zepra<span className="text-blossom">Browser</span>
            </h3>
          </div>
          <p className="text-violet-200 max-w-md mb-6 leading-relaxed">
            A web browser for Linux with its own engine.
          </p>
          
          <div className="p-5 rounded-xl bg-gradient-to-br from-plum/60 to-indigo-deep border border-white/10 mb-6">
             <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
              <Globe size={18} className="text-blossom" /> By Ketivee
            </h4>
            <p className="text-sm text-violet-200 mb-4">
              Zepra is made by Ketivee AI. Have a look at what else we make.
            </p>
            <div className="flex flex-wrap gap-2 md:gap-3 text-sm">
                <a href="https://ketivee.com" className="px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-white transition-colors">Ketivee.com</a>
                <a href="https://about.ketivee.com" className="px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-white transition-colors">About</a>
                <Link href="/blog" className="px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-white transition-colors">Blog</Link>
            </div>
          </div>
        </div>
        
        <div>
          <h4 className="text-white font-semibold mb-6">Inside Zepra</h4>
          <ul className="space-y-4 text-violet-200 text-sm">
            <li><Link href="/understand" className="hover:text-cream transition-colors">How it works</Link></li>
            <li><Link href="/docs/nxrender" className="hover:text-cream transition-colors">NXRender: drawing</Link></li>
            <li><Link href="/docs/zeprascript" className="hover:text-cream transition-colors">ZepraScript: JavaScript</Link></li>
            <li><Link href="/docs/webcore" className="hover:text-cream transition-colors">webCore: pages and layout</Link></li>
            <li><Link href="/docs/networking" className="hover:text-cream transition-colors">NXNet: network</Link></li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-white font-semibold mb-6">Resources</h4>
          <ul className="space-y-4 text-violet-200 text-sm">
            <li><Link href="/download" className="hover:text-cream transition-colors">Download</Link></li>
            <li><Link href="/docs" className="hover:text-cream transition-colors">Docs</Link></li>
            <li><Link href="/docs/api-support" className="hover:text-cream transition-colors">Web APIs in Zepra</Link></li>
            <li><Link href="/feedback" className="hover:text-cream transition-colors">Send feedback</Link></li>
            <li><Link href="/community" className="hover:text-cream transition-colors">Community</Link></li>
            <li><Link href="/sponsor" className="hover:text-cream transition-colors">Sponsor</Link></li>
            <li>
                <a href="https://github.com/ketiveezepra/Zepra" target="_blank" rel="noopener noreferrer" className="hover:text-cream transition-colors flex items-center gap-2">
                    <Github size={14} /> Source code
                </a>
            </li>
          </ul>
        </div>

        <div>
           <h4 className="text-white font-semibold mb-6">Contact</h4>
           <ul className="space-y-4 text-violet-200 text-sm">
             <li>
                 <a href="mailto:support@ketivee.com" className="flex items-center gap-2 hover:text-white transition-colors">
                     <Mail size={16} /> support@ketivee.com
                 </a>
             </li>
             <li>
                 <a href="mailto:info@ketivee.com" className="flex items-center gap-2 hover:text-white transition-colors">
                     <Mail size={16} /> info@ketivee.com
                 </a>
             </li>
             <li>
                <Link href="/contact" className="flex items-center gap-2 hover:text-white transition-colors">
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center">
                    <svg className="w-4 h-4 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-medium">Business & Partnership</span>
                    <span className="text-xs text-violet-300">Contact Form</span>
                  </div>
                </Link>
             </li>
           </ul>
        </div>

        <div>
           <h4 className="text-white font-semibold mb-6">Follow</h4>
           <ul className="space-y-4 text-violet-200 text-sm">
             <li>
                 <a href="https://x.com/ZepraBrowser" target="_blank" rel="noopener noreferrer" className="hover:text-cream transition-colors flex items-center gap-2">
                     <Twitter size={14} /> X (Twitter)
                 </a>
             </li>
             <li>
                 <a href="https://www.youtube.com/@ketivee" target="_blank" rel="noopener noreferrer" className="hover:text-cream transition-colors flex items-center gap-2">
                     <Youtube size={14} /> YouTube
                 </a>
             </li>
             <li>
                 <a href="https://www.linkedin.com/company/ketiveeai" target="_blank" rel="noopener noreferrer" className="hover:text-cream transition-colors flex items-center gap-2">
                     <Linkedin size={14} /> LinkedIn
                 </a>
             </li>
           </ul>
        </div>
        
      </div>
      
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between text-violet-300 text-xs">
        <p>© {new Date().getFullYear()} Ketivee AI / ZepraBrowser Project.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          <a href="https://policy.ketivee.com/privacy-policy" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="https://policy.ketivee.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Ketivee Legal</a>
        </div>
      </div>
    </footer>
  );
}
