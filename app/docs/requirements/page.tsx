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
                  <p>Zepra Browser 0.1.0-beta is due on 1 January 2027 for Linux on x86-64 only. Windows and macOS packages come later, and the browser does not run on NeolyxOS yet. Building Zepra from source needs more than running it.</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8 not-prose">
                      <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5">
                          <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2"><Cpu className="w-5 h-5 text-emerald-400" /> To Run Zepra</h3>
                          <ul className="space-y-2 text-sm text-gray-400">
                              <li><strong className="text-gray-300">System:</strong> Ubuntu 24.04, Debian 13 or newer</li>
                              <li><strong className="text-gray-300">CPU:</strong> x86-64</li>
                              <li><strong className="text-gray-300">RAM:</strong> 4 GB</li>
                              <li><strong className="text-gray-300">GPU:</strong> OpenGL 2.0</li>
                              <li><strong className="text-gray-300">Video:</strong> FFmpeg for H.264, HEVC, AAC, AV1, VP8, VP9 and Opus</li>
                          </ul>
                      </div>
                      <div className="p-6 rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.02] shadow-[0_0_30px_rgba(16,185,129,0.05)]">
                          <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2"><Cpu className="w-5 h-5 text-emerald-400" /> To Build Zepra</h3>
                          <ul className="space-y-2 text-sm text-gray-400">
                              <li><strong className="text-gray-300">Compiler:</strong> one with C++20 support</li>
                              <li><strong className="text-gray-300">Build tools:</strong> CMake 3.16 or newer, Ninja, pkg-config</li>
                              <li><strong className="text-gray-300">Source:</strong> Git, with submodules</li>
                              <li><strong className="text-gray-300">Checked on:</strong> Ubuntu 24.04</li>
                          </ul>
                      </div>
                  </div>

                  <h2>Software Dependencies</h2>
                  <p>Zepra is written in C++20 with its own engine. It still uses system libraries for encryption, fonts, windows and graphics. FFmpeg is not needed to build: Zepra looks for it when it runs.</p>

                  <div className="bg-amber-500/10 border border-amber-500/20 p-4 rounded-xl flex items-start gap-4 mb-8 not-prose">
                      <AlertTriangle className="w-6 h-6 text-amber-500 shrink-0 mt-0.5" />
                      <div>
                          <h4 className="text-amber-500 font-bold mb-1">C++ Standards Note</h4>
                          <p className="text-sm text-amber-200/80">The whole project is built as C++20. An older compiler that only knows C++17 cannot build it.</p>
                      </div>
                  </div>

                  <h3>Ubuntu / Debian Based Systems</h3>
                  <p>Install the toolchain and headers with apt. This is the list the project uses to build its packages on Ubuntu 24.04 (<code>installer/linux/build-deps.txt</code>):</p>
<pre><code className="language-bash">{`sudo apt update
sudo apt install \\
    build-essential \\
    ca-certificates \\
    cmake \\
    curl \\
    file \\
    git \\
    libcurl4-openssl-dev \\
    libfontconfig-dev \\
    libfreetype-dev \\
    libgl-dev \\
    libglu1-mesa-dev \\
    libharfbuzz-dev \\
    libjson-c-dev \\
    libsdl2-dev \\
    libssl-dev \\
    libwebp-dev \\
    libx11-dev \\
    libxrandr-dev \\
    ninja-build \\
    patchelf \\
    pkg-config \\
    python3 \\
    zlib1g-dev`}</code></pre>

                  <h3>Arch Linux based systems</h3>
                  <p>The project does not test builds on Arch. These packages should match the Ubuntu list:</p>
<pre><code className="language-bash">{`sudo pacman -S \\
    base-devel \\
    cmake \\
    ninja \\
    git \\
    curl \\
    openssl \\
    libx11 \\
    libxrandr \\
    mesa \\
    glu \\
    fontconfig \\
    freetype2 \\
    harfbuzz \\
    libwebp \\
    sdl2 \\
    json-c \\
    zlib`}</code></pre>

                  <h3>macOS (Homebrew)</h3>
                  <p>There is no macOS release yet, and recent changes were tested on Linux only. The project&apos;s macOS build check installs:</p>
<pre><code className="language-bash">{`brew install ninja pkg-config freetype harfbuzz webp openssl@3 json-c`}</code></pre>

                  <hr />
                  
                  <h2>Compilation Verification</h2>
                  <p>To check that everything is installed, get the source and run the configure step:</p>
<pre><code className="language-bash">{`git clone --recursive https://github.com/ketiveezepra/Zepra.git
cd Zepra
cmake -S . -B build_ninja -G Ninja -DCMAKE_BUILD_TYPE=Release -DUSE_NXRENDER=ON`}</code></pre>
                  
                  <p>If CMake finishes without missing package errors, build with <code>./build.sh release</code>. The browser is then at <code>build_ninja/bin/zepra_browser</code>.</p>

              </div>
          </div>
        </main>
      </div>
    </div>
  );
}
