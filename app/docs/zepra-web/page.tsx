import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Home, Blocks, Command } from 'lucide-react';

export default function ZepraWebDoc() {
  return (
    <div className="min-h-screen bg-bg-primary text-gray-300 antialiased selection:bg-purple-500/30 selection:text-purple-200">
      {/* Background Elements */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[url('/resources/web/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] opacity-20"></div>
        <div className="absolute top-0 right-1/4 w-[50rem] h-[50rem] bg-purple-500/10 rounded-full blur-[120px] mix-blend-screen pointer-events-none animate-pulse-slow"></div>
        <div className="absolute bottom-0 left-1/4 w-[40rem] h-[40rem] bg-pink-500/10 rounded-full blur-[100px] mix-blend-screen pointer-events-none"></div>
      </div>

      {/* Main Content Layout */}
      <div className="relative z-10 flex w-full">
        {/* Navigation Sidebar */}
        <aside className="fixed left-0 top-0 w-72 h-screen bg-[#0a0a0f]/90 backdrop-blur-xl border-r border-white/5 z-50 overflow-y-auto hidden md:block">
          <div className="p-6 border-b border-white/5">
            <Link href="/" className="flex items-center gap-3 w-full hover:opacity-80 transition-opacity">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-blue-500 flex items-center justify-center shadow-lg shadow-purple-500/20">
                <Image src="/resources/icons/zepra.svg" alt="Zepra Logo" width={24} height={24} className="object-contain" />
              </div>
              <div>
                <h1 className="font-bold text-lg text-white">ZepraBrowser</h1>
                <span className="text-xs text-gray-500">Documentation Hub</span>
              </div>
            </Link>
          </div>
          <nav className="p-4 space-y-8">
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-500 px-3">Quick Navigation</span>
              <div className="mt-2 space-y-1">
                <Link href="/docs" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all">
                  <Home className="w-4 h-4" /> Hub Home
                </Link>
                <Link href="/docs" className="flex items-center gap-3 px-3 py-2 text-sm text-purple-400 bg-purple-500/10 rounded-lg transition-all border-l-2 border-purple-500">
                  <Blocks className="w-4 h-4" /> API & Integrations
                </Link>
              </div>
            </div>
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-500 px-3">API & Integrations</span>
              <div className="mt-2 space-y-1">
                <Link href="/docs/api-support" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6">API Support</Link>
                <Link href="/docs/api-blocked-by-design" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6">Blocked API Design</Link>
                <Link href="/docs/configuration-system" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6">Config System</Link>
                <Link href="/docs/zepra-web" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6">Zepra Web Integration</Link>
                <Link href="/docs/ai" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6">AI Processing</Link>
              </div>
            </div>
          </nav>
        </aside>

        {/* Dynamic Content */}
        <main className="md:ml-72 flex-1 min-w-0 min-h-screen py-16 px-6 sm:px-12 lg:px-24 mx-auto flex flex-col items-center">
            <div className="w-full max-w-4xl">
              {/* Page Header */}
              <div className="flex items-center gap-6 mb-12 border-b border-white/10 w-full pb-8">
                  <div className="w-20 h-20 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-center shrink-0 shadow-lg shadow-purple-500/10">
                      <Blocks className="w-10 h-10 text-purple-400" />
                  </div>
                  <div>
                      <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-400 tracking-tight">Zepra Web</h1>
                      <p className="text-purple-400 mt-2 text-sm font-mono tracking-wide">Integration details for deep functionalities</p>
                  </div>
              </div>

              <div 
                className="prose prose-invert prose-purple min-w-full max-w-none prose-h2:border-b prose-h2:border-white/10 prose-h2:pb-2 prose-a:text-purple-400 hover:prose-a:text-purple-300 prose-pre:bg-[#12121a] prose-pre:border prose-pre:border-white/5 prose-pre:rounded-xl"
                dangerouslySetInnerHTML={{ __html: "\n\n\n\n\n<p>HTML\nHTML provides the fundamental building blocks for structuring Web documents and apps.</p>\n<p>CSS\nCascading Style Sheets are used to describe the appearance of Web documents and apps.</p>\n<p>JavaScript\nJavaScript is the Web's native programming language.</p>\n<p>WebAssembly\nWebAssembly allows programs written in C, C++, Rust, Swift, C#, Go, and more to run on the Web.</p>\n<p>HTTP\nHTTP is the fundamental Internet protocol for fetching documents, stylesheets, scripts, images, videos, fonts, and other resources over the Web — and for sending data back to Web servers.</p>\n<p>Media\nFormats, codecs, protocols, APIs, and techniques for embedding and streaming video, audio, and image content in Web documents and apps.</p>\n<p>SVG\nScalable Vector Graphics lets you create images that scale smoothly to any size.</p>\n<p>MathML\nMathML lets you display complex mathematical notation on the Web.</p>\n<p>URI\nUniform Resource Identifiers are used by various technologies, including the browser itself via the address bar, to identify resources in various ways.</p>\n<p>WebDriver\nWebDriver is a browser-automation mechanism for remotely controlling a browser by emulating the actions of a real person using the browser. It's widely used for cross-browser testing of Web apps.</p>\n<p>Web Extensions\nWeb Extensions are a way for you to give users enhanced capabilities in their browsers — for doing things such as blocking ads and other content, customizing the appearance of pages, and more.</p>\n<p>Web App Manifests\nWeb App Manifests let you enable users to install Web apps to their device home screens, with aspects such as portrait/landscape screen orientation and display mode (e.g., full screen) pre-set.</p>\n<p>Progressive Web Apps (PWAs)\nProgressive Web Apps provide a user experience similar to native mobile apps.</p>\n<p>OpenSearch\nOpenSearch allows a website to describe a search engine for itself, so that a browser or other client application can use that search engine.</p>\n<p>XML\nThe Extensible Markup Language is a strict serialization of the Document Object Model.</p>\n<p>XSLT\nExtensible Stylesheet Language Transformations is an XML-based language used, in conjunction with specialized processing software, for the transformation of XML documents.</p>\n<p>XPath\nXPath uses a non-XML syntax to provide a flexible way of addressing (pointing to) different parts of an XML document. It can also be used to test addressed nodes within a document to determine whether they match a pattern or not.</p>\n<p>EXSLT\nEXSLT a set of extensions to XSLT.</p>\n\n        \n                " }}
              />
          </div>
        </main>
      </div>
    </div>
  );
}
