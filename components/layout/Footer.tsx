import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Mail, Github, Globe, Twitter, Youtube, Linkedin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black pt-16 pb-8 px-8 mt-24">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-6 gap-8 md:gap-12">
        
        <div className="col-span-2 md:col-span-2 mb-4 md:mb-0">
          <div className="flex items-center gap-3 mb-4">
            <Image src="/resources/icons/zepra.svg" alt="Zepra Logo" width={32} height={32} />
            <h3 className="text-2xl font-bold tracking-tighter text-white">
              Zepra<span className="text-blue-500">Browser</span>
            </h3>
          </div>
          <p className="text-zinc-400 max-w-md mb-6 leading-relaxed">
            A next-generation, community-driven browser engine designed from scratch for maximum performance, security, and developer control. 
          </p>
          
          <div className="p-5 rounded-xl bg-gradient-to-br from-blue-900/10 to-purple-900/10 border border-white/10 mb-6">
             <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
              <Globe size={18} className="text-blue-500" /> By Ketivee
            </h4>
            <p className="text-sm text-zinc-400 mb-4">
              ZepraBrowser is proudly incubated by Ketivee AI. Discover our other projects and join our growing open-source ecosystem.
            </p>
            <div className="flex flex-wrap gap-2 md:gap-3 text-sm">
                <a href="https://ketivee.com" className="px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-white transition-colors">Ketivee.com</a>
                <a href="https://about.ketivee.com" className="px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-white transition-colors">About</a>
                <Link href="/blog" className="px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-white transition-colors">Blog</Link>
            </div>
          </div>
        </div>
        
        <div>
          <h4 className="text-white font-semibold mb-6">Engine Architecture</h4>
          <ul className="space-y-4 text-zinc-400 text-sm">
            <li><Link href="/dev" className="hover:text-blue-400 transition-colors">NXRender</Link></li>
            <li><Link href="/dev" className="hover:text-blue-400 transition-colors">ZepraScript Runtime</Link></li>
            <li><Link href="/dev" className="hover:text-blue-400 transition-colors">Capability Sandboxing</Link></li>
            <li><Link href="/dev" className="hover:text-blue-400 transition-colors">System UI Framework</Link></li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-white font-semibold mb-6">Resources</h4>
          <ul className="space-y-4 text-zinc-400 text-sm">
            <li><Link href="/docs" className="hover:text-blue-400 transition-colors">Developer Hub</Link></li>
            <li><Link href="/docs" className="hover:text-blue-400 transition-colors">API Reference</Link></li>
            <li><Link href="/feedback" className="hover:text-blue-400 transition-colors">Submit Feedback & Patches</Link></li>
            <li><Link href="/community" className="hover:text-blue-400 transition-colors">Community Forum</Link></li>
            <li><Link href="/donate" className="hover:text-blue-400 transition-colors">Support Development</Link></li>
            <li>
                <a href="https://github.com/KetiveeAI/zepra" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors flex items-center gap-2">
                    <Github size={14} /> Repository
                </a>
            </li>
          </ul>
        </div>

        <div>
           <h4 className="text-white font-semibold mb-6">Contact & Support</h4>
           <ul className="space-y-4 text-zinc-400 text-sm">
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
                 <a href="mailto:business@ketivee.com" className="flex items-center gap-2 hover:text-white transition-colors">
                     <Mail size={16} /> business@ketivee.com
                 </a>
             </li>
           </ul>
        </div>

        <div>
           <h4 className="text-white font-semibold mb-6">Social Links</h4>
           <ul className="space-y-4 text-zinc-400 text-sm">
             <li>
                 <a href="https://x.com/ZepraBrowser" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors flex items-center gap-2">
                     <Twitter size={14} /> X (Twitter)
                 </a>
             </li>
             <li>
                 <a href="https://www.youtube.com/@ketivee" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors flex items-center gap-2">
                     <Youtube size={14} /> YouTube
                 </a>
             </li>
             <li>
                 <a href="https://www.linkedin.com/company/ketiveeai" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors flex items-center gap-2">
                     <Linkedin size={14} /> LinkedIn
                 </a>
             </li>
           </ul>
        </div>
        
      </div>
      
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between text-zinc-500 text-xs">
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
