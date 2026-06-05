'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { History, ChevronDown } from 'lucide-react';

interface Version {
  version: string;
}

export default function PastVersionsButton({ slug }: { slug: string }) {
  const [versions, setVersions] = useState<string[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchVersions() {
      try {
        const res = await fetch(`/api/docs/versions?slug=${slug}`);
        if (res.ok) {
          const data = await res.json();
          if (data.versions && data.versions.length > 0) {
            setVersions(data.versions.map((v: Version) => v.version));
          }
        }
      } catch (error) {
        console.error('Failed to fetch past versions:', error);
      } finally {
        setLoading(false);
      }
    }
    
    fetchVersions();
  }, [slug]);

  if (loading || versions.length === 0) {
    return (
      <div className="relative">
        <button 
          disabled
          className="flex items-center gap-2 px-4 py-2 bg-[#1a1a24]/50 border border-white/5 rounded-lg text-sm text-gray-500 cursor-not-allowed"
          title="No past versions available yet"
        >
          <History size={16} />
          Past Versions
        </button>
      </div>
    );
  }

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 bg-[#1a1a24] hover:bg-[#252532] border border-white/10 rounded-lg text-sm text-gray-300 hover:text-white transition-colors"
      >
        <History size={16} />
        Past Versions
        <ChevronDown size={14} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-48 bg-[#1a1a24] border border-white/10 rounded-xl shadow-xl overflow-hidden z-50">
          <div className="py-2">
            {versions.map(version => (
              <Link 
                key={version}
                href={`/docs/archive/${slug}/${version}`}
                className="block px-4 py-2 text-sm text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
              >
                Version {version}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
