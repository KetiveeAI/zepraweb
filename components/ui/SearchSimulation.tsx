"use client";

import React, { useEffect, useState } from 'react';
import { Search, Command } from 'lucide-react';

export function SearchSimulation() {
  const [text, setText] = useState('');
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const searches = [
    "Search the web privately",
    "Fast native rendering",
    "Absolute capability sandboxing",
    "No telemetry, pure speed"
  ];

  useEffect(() => {
    if (index === searches.length) {
      setIndex(0);
      return;
    }

    if (subIndex === searches[index].length + 1 && !isDeleting) {
      setTimeout(() => setIsDeleting(true), 1500);
      return;
    }

    if (subIndex === 0 && isDeleting) {
      setIsDeleting(false);
      setIndex((prev) => prev + 1);
      return;
    }

    const timeout = setTimeout(() => {
      setText(searches[index].substring(0, subIndex));
      setSubIndex((prev) => prev + (isDeleting ? -1 : 1));
    }, Math.max(isDeleting ? 30 : 50, Math.random() * 50 + (isDeleting ? 10 : 30)));

    return () => clearTimeout(timeout);
  }, [subIndex, index, isDeleting, searches]);

  return (
    <div className="hidden lg:flex items-center gap-3 px-4 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full transition-colors w-80 overflow-hidden relative cursor-pointer group shadow-[0_0_15px_rgba(37,99,235,0.1)]">
      <Search size={16} className="text-zinc-400 group-hover:text-blue-400 transition-colors flex-shrink-0" />
      <div className="flex-1 whitespace-nowrap overflow-hidden flex items-center">
        <span className="text-sm font-medium text-zinc-300 tracking-wide font-mono">
          {text}
        </span>
        <span className="animate-pulse w-1.5 h-4 bg-blue-500 ml-0.5 inline-block"></span>
      </div>
      <div className="absolute right-3 flex items-center gap-1 opacity-50 group-hover:opacity-100 transition-opacity">
        <span className="flex items-center justify-center w-5 h-5 rounded bg-black/50 border border-white/10 text-[10px] text-zinc-400">
           <Command size={10} />
        </span>
        <span className="flex items-center justify-center w-5 h-5 rounded bg-black/50 border border-white/10 text-[10px] text-zinc-400">K</span>
      </div>
    </div>
  );
}
