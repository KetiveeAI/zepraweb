import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Clock } from 'lucide-react';
import { notFound } from 'next/navigation';
import dbConnect, { DocVersion } from '@/app/lib/mongodb';

// Fetch specific doc version from the database
async function getDocVersion(slug: string, version: string) {
  try {
    await dbConnect();
    const doc = await DocVersion.findOne({ slug, version }).lean();
    return doc;
  } catch (err) {
    console.error("Error fetching doc version:", err);
    return null;
  }
}

export default async function ArchivePage(props: { params: Promise<{ slug: string, version: string }> }) {
  const params = await props.params;
  const doc = await getDocVersion(params.slug, params.version);

  if (!doc) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-gray-100 antialiased font-sans">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <Link href={`/docs/${params.slug}`} className="inline-flex items-center gap-2 text-sm text-indigo-400 hover:text-indigo-300 mb-8 transition-colors">
          <ArrowLeft size={16} />
          Back to Latest Documentation
        </Link>
        
        <header className="mb-12 pb-8 border-b border-white/10">
          <div className="flex items-center gap-3 mb-4">
            <span className="px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 rounded-full text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5">
              <Clock size={12} />
              Archived Version
            </span>
            <span className="text-gray-500 text-sm">v{doc.version}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{params.slug} Documentation</h1>
          <p className="text-gray-400">
            You are viewing an older version of this documentation. Some information may be out of date.
          </p>
        </header>

        {/* Since content is stored as HTML, we use dangerouslySetInnerHTML */}
        <article className="prose prose-invert prose-indigo max-w-none">
          <div dangerouslySetInnerHTML={{ __html: doc.content as string }} />
        </article>
      </div>
    </div>
  );
}
