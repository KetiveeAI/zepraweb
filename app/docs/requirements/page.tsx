import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Home, ClipboardList, Cpu, AlertTriangle } from 'lucide-react';

export default function RequirementsDoc() {
  return (
    <div className="min-h-screen bg-bg-primary text-gray-300 antialiased selection:bg-emerald-500/30 selection:text-emerald-200">
      {/* Background Elements */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[url('/resources/web/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] opacity-20"></div>
        <div className="absolute top-0 right-1/4 w-[50rem] h-[50rem] bg-emerald-500/10 rounded-full blur-[120px] mix-blend-screen pointer-events-none animate-pulse-slow"></div>
        <div className="absolute bottom-0 left-1/4 w-[40rem] h-[40rem] bg-blue-500/10 rounded-full blur-[100px] mix-blend-screen pointer-events-none"></div>
      </div>

      {/* Main Content Layout */}
      <div className="relative z-10 flex w-full">
        {/* Navigation Sidebar */}
        <aside className="fixed left-0 top-0 w-72 h-screen bg-[#0a0a0f]/90 backdrop-blur-xl border-r border-white/5 z-50 overflow-y-auto hidden md:block">
          <div className="p-6 border-b border-white/5">
            <Link href="/" className="flex items-center gap-3 w-full hover:opacity-80 transition-opacity">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-blue-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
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
                <Link href="/docs/requirements" className="flex items-center gap-3 px-3 py-2 text-sm text-emerald-400 bg-emerald-500/10 rounded-lg transition-all border-l-2 border-emerald-500">
                  <ClipboardList className="w-4 h-4" /> System Requirements
                </Link>
              </div>
            </div>
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-500 px-3">Overview</span>
              <div className="mt-2 space-y-1">
                <Link href="/docs/guide" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6">Developer Guide</Link>
                <Link href="/docs/architecture" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6">Architecture</Link>
                <Link href="/docs/filetree" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6">Complete File Tree</Link>
              </div>
            </div>
          </nav>
        </aside>

        {/* Dynamic Content */}
        <main className="md:ml-72 flex-1 min-w-0 min-h-screen py-16 px-6 sm:px-12 lg:px-24 mx-auto flex flex-col items-center">
            <div className="w-full max-w-4xl">
              {/* Page Header with Icon */}
              <div className="flex items-center gap-6 mb-12 border-b border-white/10 w-full pb-8">
                  <div className="w-20 h-20 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-center shrink-0 shadow-lg shadow-emerald-500/10">
                      <Cpu className="w-10 h-10 text-emerald-400" />
                  </div>
                  <div>
                      <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-400 tracking-tight">Requirements</h1>
                      <p className="text-emerald-400 mt-2 text-sm font-mono tracking-wide">System & Build Prerequisites</p>
                  </div>
              </div>

              <div className="prose prose-invert prose-emerald min-w-full max-w-none prose-h2:border-b prose-h2:border-white/10 prose-h2:pb-2 prose-h3:text-emerald-400 prose-a:text-emerald-400 hover:prose-a:text-emerald-300 prose-pre:bg-[#12121a] prose-pre:border prose-pre:border-white/5 prose-pre:rounded-xl">

                  <h2>Hardware Requirements</h2>
                  <p>ZepraBrowser is designed to be lean and performant, targeting NeolyxOS and generic Linux environments. However, compiling the browser engine (ZepraScript, WebCore, and NXRender-cpp) from source requires slightly more resources than just running it.</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8 not-prose">
                      <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5">
                          <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2"><Cpu className="w-5 h-5 text-emerald-400" /> Minimum (Runtime)</h3>
                          <ul className="space-y-2 text-sm text-gray-400">
                              <li><strong className="text-gray-300">CPU:</strong> 1.0 GHz dual-core processor</li>
                              <li><strong className="text-gray-300">RAM:</strong> 1 GB (2 GB recommended)</li>
                              <li><strong className="text-gray-300">Storage:</strong> 250 MB free disk space</li>
                              <li><strong className="text-gray-300">GPU:</strong> OpenGL 3.3 compatible</li>
                              <li><strong className="text-gray-300">OS:</strong> Linux (X11/Wayland), NeolyxOS</li>
                          </ul>
                      </div>
                      <div className="p-6 rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.02] shadow-[0_0_30px_rgba(16,185,129,0.05)]">
                          <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2"><Cpu className="w-5 h-5 text-emerald-400" /> Recommended (Compilation)</h3>
                          <ul className="space-y-2 text-sm text-gray-400">
                              <li><strong className="text-gray-300">CPU:</strong> 4+ cores (e.g., Intel i5 / Ryzen 5)</li>
                              <li><strong className="text-gray-300">RAM:</strong> 8 GB+ (for fast parallel builds)</li>
                              <li><strong className="text-gray-300">Storage:</strong> 2 GB free disk space (SSD)</li>
                              <li><strong className="text-gray-300">Compiler:</strong> GCC 11+ or Clang 14+</li>
                              <li><strong className="text-gray-300">Build Tool:</strong> Ninja (highly recommended)</li>
                          </ul>
                      </div>
                  </div>

                  <h2>Software Dependencies</h2>
                  <p>The Zepra engine stack relies on modern C++17 paradigms and explicit C allocations for critical loops. We minimize external dependencies to maintain OS-independence, but compiling the standalone native browser requires the following libraries.</p>

                  <div className="bg-amber-500/10 border border-amber-500/20 p-4 rounded-xl flex items-start gap-4 mb-8 not-prose">
                      <AlertTriangle className="w-6 h-6 text-amber-500 shrink-0 mt-0.5" />
                      <div>
                          <h4 className="text-amber-500 font-bold mb-1">C++ Standards Note</h4>
                          <p className="text-sm text-amber-200/80">ZepraScript and WebCore strictly require C++17 support. Ensure your compiler is updated before proceeding. C++20 features are explicitly avoided to guarantee compatibility with older NeolyxOS kernel headers.</p>
                      </div>
                  </div>

                  <h3>Ubuntu / Debian Based Systems</h3>
                  <p>Install the required compilation toolchain and headers via apt:</p>
<pre><code className="language-bash">{`sudo apt update
sudo apt install \\
    build-essential \\
    cmake \\
    ninja-build \\
    libcurl4-openssl-dev \\
    libssl-dev \\
    libx11-dev \\
    libgl1-mesa-dev \\
    libfreetype6-dev \\
    libharfbuzz-dev \\
    libsdl2-dev \\
    libjson-c-dev \\
    libsqlite3-dev`}</code></pre>

                  <h3>Arch Linux based systems</h3>
                  <p>Install the required compilation toolchain and headers via pacman:</p>
<pre><code className="language-bash">{`sudo pacman -S \\
    base-devel \\
    cmake \\
    ninja \\
    curl \\
    openssl \\
    libx11 \\
    mesa \\
    freetype2 \\
    harfbuzz \\
    sdl2 \\
    json-c \\
    sqlite`}</code></pre>

                  <h3>macOS (Homebrew)</h3>
                  <p>macOS builds are supported primarily for developer debugging.</p>
<pre><code className="language-bash">{`brew install cmake ninja sdl2 curl openssl sqlite harfbuzz freetype`}</code></pre>

                  <hr />
                  
                  <h2>Compilation Verification</h2>
                  <p>To verify that all requirements have been met, simply run a configuration pass with CMake:</p>
<pre><code className="language-bash">{`mkdir build && cd build
cmake .. -G Ninja -DZEPRA_BUILD_TESTS=ON`}</code></pre>
                  
                  <p>If CMake completes without missing package errors, your system meets all requirements to compile ZepraBrowser.</p>

              </div>
          </div>
        </main>
      </div>
    </div>
  );
}
