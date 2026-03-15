import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Home, Cpu, Layers, BookOpen, Search, Code, CheckCircle, Shield } from 'lucide-react';

export default function ZepraCoreReadmeDoc() {
  return (
    <div className="min-h-screen bg-bg-primary text-gray-300 antialiased selection:bg-emerald-500/30 selection:text-emerald-200">
      {/* Background Elements */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[url('/resources/web/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] opacity-20"></div>
        <div className="absolute top-0 right-1/4 w-[50rem] h-[50rem] bg-indigo-500/10 rounded-full blur-[120px] mix-blend-screen pointer-events-none animate-pulse-slow"></div>
        <div className="absolute bottom-0 left-1/4 w-[40rem] h-[40rem] bg-emerald-500/10 rounded-full blur-[100px] mix-blend-screen pointer-events-none"></div>
      </div>

      {/* Main Content Layout */}
      <div className="relative z-10 flex w-full">
        {/* Navigation Sidebar */}
        <aside className="fixed left-0 top-0 w-72 h-screen bg-[#0a0a0f]/90 backdrop-blur-xl border-r border-white/5 z-50 overflow-y-auto hidden md:block">
          <div className="p-6 border-b border-white/5">
            <Link href="/" className="flex items-center gap-3 w-full hover:opacity-80 transition-opacity">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-blue-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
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
                 <Link href="/docs/zepra-core-readme" className="flex items-center gap-3 px-3 py-2 text-sm text-indigo-400 bg-indigo-500/10 rounded-lg transition-all border-l-2 border-indigo-500">
                   <BookOpen className="w-4 h-4" /> Core README
                 </Link>
               </div>
            </div>
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-500 px-3">Core & Architecture</span>
              <div className="mt-2 space-y-1">
                <Link href="/docs/architecture" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6">System Architecture</Link>
                <Link href="/docs/system" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6">OS Interlayers</Link>
                <Link href="/docs/zeprascript" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6">ZepraScript Engine</Link>
              </div>
            </div>
          </nav>
        </aside>

        {/* Dynamic Content */}
        <main className="md:ml-72 flex-1 min-w-0 min-h-screen py-16 px-6 sm:px-12 lg:px-24 mx-auto flex flex-col items-center">
            <div className="w-full max-w-4xl">
              {/* Page Header with Icon */}
              <div className="flex items-center gap-6 mb-12 border-b border-white/10 w-full pb-8">
                  <div className="w-20 h-20 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-center shrink-0 shadow-lg shadow-indigo-500/10">
                      <Cpu className="w-10 h-10 text-indigo-400" />
                  </div>
                  <div>
                      <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-400 tracking-tight">Zepra Core Readme</h1>
                      <p className="text-indigo-400 mt-2 text-sm font-mono tracking-wide">Zepra Core Browser</p>
                  </div>
              </div>

              <div className="prose prose-invert prose-indigo min-w-full max-w-none prose-h2:border-b prose-h2:border-white/10 prose-h2:pb-2 prose-h3:text-indigo-400 prose-a:text-indigo-400 hover:prose-a:text-indigo-300 prose-pre:bg-[#12121a] prose-pre:border prose-pre:border-white/5 prose-pre:rounded-xl">

                <p className="font-semibold text-xl italic text-gray-400">Smooth, fast, and wild like a zebra in the tech jungle ⚡</p>
                <p>A lightweight, high-performance web browser built with <strong>C/C++</strong> and SDL2, featuring integrated <strong>Ketivee Authentication System</strong> and <strong>KetiveeSearch</strong> engine.</p>
                
                <h2>🌟 Features</h2>
                
                <h3>🔐 Integrated Authentication System</h3>
                <ul>
                  <li><strong>Seamless Login</strong>: Integrated with Ketivee authentication server</li>
                  <li><strong>2FA Support</strong>: Two-factor authentication with TOTP codes</li>
                  <li><strong>Session Management</strong>: Automatic token refresh and session persistence</li>
                  <li><strong>Cross-Domain Auth</strong>: Share authentication across Ketivee subdomains</li>
                  <li><strong>Password Manager</strong>: Secure storage for third-party website credentials</li>
                  <li><strong>Security First</strong>: HTTP-only cookies, secure token handling</li>
                </ul>
                
                <h3>🚀 Performance & Speed</h3>
                <ul>
                  <li><strong>Lightning Fast</strong>: Optimized C++ engine with minimal memory footprint</li>
                  <li><strong>Hardware Acceleration</strong>: OpenGL rendering for smooth graphics</li>
                  <li><strong>Memory Efficient</strong>: Smart tab management and resource optimization</li>
                  <li><strong>Cross-Platform</strong>: Windows, Linux, and macOS support</li>
                </ul>

                <h3>🔍 Search & Navigation</h3>
                <ul>
                  <li><strong>KetiveeSearch</strong>: Integrated search engine with privacy focus</li>
                  <li><strong>Smart Address Bar</strong>: URL completion and search suggestions</li>
                  <li><strong>Tab Management</strong>: Multi-tab browsing with drag-and-drop</li>
                  <li><strong>Bookmarks</strong>: Quick access to favorite sites</li>
                  <li><strong>History</strong>: Smart browsing history with search</li>
                </ul>
                
                <h3>🛡️ Security & Privacy</h3>
                <ul>
                  <li><strong>Built-in Ad Blocking</strong>: Automatic ad and tracker blocking</li>
                  <li><strong>HTTPS Enforcement</strong>: Secure connections by default</li>
                  <li><strong>Sandbox Mode</strong>: Isolated browsing for enhanced security</li>
                  <li><strong>Privacy Controls</strong>: Granular privacy settings</li>
                  <li><strong>Content Filtering</strong>: Safe browsing with customizable filters</li>
                </ul>
                
                <h3>🎨 Modern UI</h3>
                <ul>
                  <li><strong>Dark/Light Themes</strong>: Automatic theme switching</li>
                  <li><strong>Responsive Design</strong>: Adapts to different screen sizes</li>
                  <li><strong>Customizable</strong>: Extensive UI customization options</li>
                  <li><strong>Accessibility</strong>: Screen reader support and keyboard navigation</li>
                </ul>

                <h2>🏗️ Architecture</h2>
<pre><code className="language-text">Zepra Core Browser Engine
├── Core Engine (C++)
│   ├── HTML Parser
│   ├── CSS Engine
│   ├── JavaScript Runtime (ZepraScript)
│   └── Rendering Engine (NXRender/SDL2/OpenGL)
├── Authentication System
│   ├── ZepraAuthManager
│   ├── Session Management
│   ├── 2FA Handler
│   └── Password Manager
├── UI Layer
│   ├── Window Management
│   ├── Tab Manager
│   ├── Auth Dialogs
│   └── Input Handling
├── Network Layer
│   ├── HTTP Client (CURL)
│   ├── Cookie Management
│   └── Security Layer
└── Search Integration
    └── KetiveeSearch Engine</code></pre>

                <h2>🚀 Quick Start</h2>
                
                <h3>Prerequisites</h3>
                <h4><strong>Ubuntu/Debian</strong></h4>
<pre><code className="language-bash">sudo apt update
sudo apt install build-essential cmake pkg-config
sudo apt install libsdl2-dev libsdl2-ttf-dev libsdl2-image-dev
sudo apt install libcurl4-openssl-dev libssl-dev libjson-c-dev</code></pre>

                <h4><strong>CentOS/RHEL/Fedora</strong></h4>
<pre><code className="language-bash">sudo yum groupinstall "Development Tools"
sudo yum install cmake pkg-config
sudo yum install SDL2-devel SDL2_ttf-devel SDL2_image-devel
sudo yum install libcurl-devel openssl-devel json-c-devel</code></pre>

                <h4><strong>macOS</strong></h4>
<pre><code className="language-bash">brew install cmake pkg-config
brew install sdl2 sdl2_ttf sdl2_image
brew install curl openssl json-c</code></pre>

                <h4><strong>Windows</strong></h4>
                <ul>
                  <li>Install Visual Studio 2019+ or MinGW-w64</li>
                  <li>Install vcpkg and required packages:</li>
                </ul>
<pre><code className="language-cmd">vcpkg install sdl2 sdl2-ttf sdl2-image curl openssl json-c</code></pre>

                <h3>Building from Source</h3>
<pre><code className="language-bash"># Clone the repository
git clone https://github.com/ketivee/zepra-browser.git
cd zepra-browser

# Make build script executable
chmod +x build-zepra-core.sh

# Build the browser
./build-zepra-core.sh

# Run the browser
./run-zepra.sh</code></pre>

                <h3>Windows Build</h3>
<pre><code className="language-powershell"># Using Visual Studio
cmake -G "Visual Studio 16 2019" -A x64 ..
cmake --build . --config Release

# Using MinGW
cmake -G "MinGW Makefiles" ..
mingw32-make</code></pre>

                <h2>🔐 Authentication System</h2>
                <h3><strong>Login Process</strong></h3>
                <ol>
                  <li><strong>Email/Password</strong>: Enter your Ketivee credentials</li>
                  <li><strong>2FA Verification</strong>: If enabled, enter TOTP code</li>
                  <li><strong>Session Creation</strong>: Secure token-based session</li>
                  <li><strong>Cross-Domain Access</strong>: Automatic authentication for Ketivee services</li>
                </ol>
                
                <h3><strong>Supported Domains</strong></h3>
                <ul>
                  <li><code>ketivee.com</code> - Main platform</li>
                  <li><code>auth.ketivee.com</code> - Authentication server</li>
                  <li><code>ketiveeai.com</code> - AI platform</li>
                  <li><code>docs.ketivee.com</code> - Documentation</li>
                  <li><code>mail.ketivee.com</code> - Email service</li>
                  <li><code>workspace.ketivee.com</code> - Development workspace</li>
                </ul>
                
                <h3><strong>Security Features</strong></h3>
                <ul>
                  <li><strong>HTTP-Only Cookies</strong>: Secure cookie storage</li>
                  <li><strong>Token Refresh</strong>: Automatic session renewal</li>
                  <li><strong>Domain Validation</strong>: Whitelist-based access control</li>
                  <li><strong>Encrypted Storage</strong>: Secure credential storage</li>
                  <li><strong>Session Timeout</strong>: Configurable session limits</li>
                </ul>

                <h2>🎨 UI Components</h2>
                <h3><strong>Authentication Dialogs</strong></h3>
                <ul>
                  <li><strong>Login Dialog</strong>: Email/password input with validation</li>
                  <li><strong>2FA Dialog</strong>: TOTP code input with timer</li>
                  <li><strong>Password Prompt</strong>: Third-party website credential storage</li>
                  <li><strong>Error Handling</strong>: User-friendly error messages</li>
                </ul>
                <h3><strong>Browser Interface</strong></h3>
                <ul>
                  <li><strong>Address Bar</strong>: URL input with search integration</li>
                  <li><strong>Tab Bar</strong>: Multi-tab management with thumbnails</li>
                  <li><strong>Bookmarks Bar</strong>: Quick access to saved sites</li>
                  <li><strong>Status Bar</strong>: Loading progress and security indicators</li>
                </ul>

                <h2>🔧 Configuration</h2>
                <h3><strong>Default Configuration</strong></h3>
<pre><code className="language-json">{`{
    "browser": {
        "name": "Zepra Core Browser",
        "version": "1.0.0",
        "userAgent": "Zepra Core/1.0",
        "defaultSearchEngine": "ketivee",
        "homepage": "https://ketivee.com"
    },
    "authentication": {
        "serverUrl": "https://auth.ketivee.com",
        "sessionTimeout": 604800,
        "autoRefresh": true,
        "secureMode": true
    },
    "ui": {
        "theme": "dark",
        "fontSize": 16,
        "showBookmarksBar": true
    },
    "security": {
        "enableSandbox": true,
        "blockAds": true,
        "blockTrackers": true
    }
}`}</code></pre>

                <h3><strong>Environment Variables</strong></h3>
                <ul>
                  <li><code>ZEPRA_CONFIG_PATH</code>: Configuration directory</li>
                  <li><code>ZEPRA_ASSETS_PATH</code>: Assets directory</li>
                  <li><code>ZEPRA_DATA_PATH</code>: User data directory</li>
                </ul>

                <h2>🛠️ Development</h2>
                <h3><strong>Project Structure</strong></h3>
<pre><code className="language-text">{`zepra/
├── src/
│   ├── main.cpp                 # Application entry point
│   ├── auth/
│   │   └── zepra_auth.cpp      # Authentication system
│   ├── ui/
│   │   ├── auth_ui.cpp         # Authentication UI
│   │   ├── window.cpp          # Window management
│   │   └── tab_manager.cpp     # Tab handling
│   ├── engine/
│   │   ├── html_parser.cpp     # HTML parsing
│   │   └── dev_tools.cpp       # Developer tools
│   ├── search/
│   │   └── ketivee_search.cpp  # Search integration
│   └── config/
│       └── config_manager.cpp   # Configuration management
├── include/
│   ├── auth/
│   │   └── zepra_auth.h        # Authentication headers
│   ├── ui/
│   │   ├── auth_ui.h           # UI headers
│   │   └── window.h
├── assets/
│   ├── fonts/                  # Font files
│   ├── icons/                  # Browser icons
│   └── themes/                 # UI themes
├── config/
│   └── zepra_config.json       # Configuration file
└── build/
    └── bin/
        └── zepra               # Executable`}</code></pre>

                <h3><strong>Building for Development</strong></h3>
<pre><code className="language-bash">{`# Debug build
cmake -DCMAKE_BUILD_TYPE=Debug ..
make -j$(nproc)

# With sanitizers
cmake -DCMAKE_BUILD_TYPE=Debug -DCMAKE_CXX_FLAGS="-fsanitize=address,undefined" ..
make -j$(nproc)`}</code></pre>

                <h3><strong>Testing</strong></h3>
<pre><code className="language-bash">{`# Run unit tests
make test

# Run integration tests
./test/integration_tests.sh

# Run authentication tests
./test/auth_tests.sh`}</code></pre>
                
                <h2>📦 Installation</h2>
<pre><code className="language-bash">{`# Build the browser
./build-zepra-core.sh

# Install system-wide
sudo ./install-zepra.sh

# Run from anywhere
zepra`}</code></pre>

                <h2>🔍 Search Integration</h2>
                <h3><strong>KetiveeSearch Features</strong></h3>
                <ul>
                  <li><strong>Fast Results</strong>: Optimized search algorithms</li>
                  <li><strong>Privacy</strong>: No tracking or data collection</li>
                  <li><strong>Customizable</strong>: Easy to switch between search engines</li>
                  <li><strong>Local Search</strong>: Offline search capabilities</li>
                  <li><strong>Smart Suggestions</strong>: Context-aware search suggestions</li>
                </ul>

                <h2>🛡️ Security Features</h2>
                <h3><strong>Built-in Protection</strong></h3>
                <ul>
                  <li><strong>Ad Blocking</strong>: Automatic ad and tracker blocking</li>
                  <li><strong>HTTPS Enforcement</strong>: Secure connections by default</li>
                  <li><strong>Content Filtering</strong>: Safe browsing with customizable filters</li>
                  <li><strong>Sandbox Mode</strong>: Isolated browsing for enhanced security</li>
                  <li><strong>Privacy Controls</strong>: Granular privacy settings</li>
                </ul>
                
                <h3><strong>Authentication Security</strong></h3>
                <ul>
                  <li><strong>Token-based</strong>: JWT tokens for session management</li>
                  <li><strong>HTTP-Only Cookies</strong>: Secure cookie storage</li>
                  <li><strong>Domain Validation</strong>: Whitelist-based access control</li>
                  <li><strong>Session Timeout</strong>: Configurable session limits</li>
                  <li><strong>2FA Support</strong>: Two-factor authentication</li>
                </ul>

                <h2>🎯 Performance</h2>
                <h3><strong>Optimizations</strong></h3>
                <ul>
                  <li><strong>Memory Management</strong>: Smart tab and resource management</li>
                  <li><strong>Hardware Acceleration</strong>: OpenGL rendering</li>
                  <li><strong>Caching</strong>: Intelligent page and resource caching</li>
                  <li><strong>Compression</strong>: Gzip and Brotli support</li>
                  <li><strong>Parallel Processing</strong>: Multi-threaded rendering</li>
                </ul>

                <h3><strong>Benchmarks</strong></h3>
                <ul>
                  <li><strong>Startup Time</strong>: &lt; 2 seconds</li>
                  <li><strong>Memory Usage</strong>: &lt; 100MB base</li>
                  <li><strong>Tab Memory</strong>: ~50MB per tab</li>
                  <li><strong>Rendering</strong>: 60 FPS smooth scrolling</li>
                </ul>

                <h2>🤝 Contributing</h2>
                <ol>
                  <li>Fork the repository</li>
                  <li>Create a feature branch (<code>git checkout -b feature/amazing-feature</code>)</li>
                  <li>Commit your changes (<code>git commit -m 'Add amazing feature'</code>)</li>
                  <li>Push to the branch (<code>git push origin feature/amazing-feature</code>)</li>
                  <li>Open a Pull Request</li>
                </ol>

                <h3><strong>Development Guidelines</strong></h3>
                <ul>
                  <li>Follow C++17 standards</li>
                  <li>Use consistent naming conventions</li>
                  <li>Add unit tests for new features</li>
                  <li>Update documentation</li>
                  <li>Follow security best practices</li>
                </ul>

                <h2>🚀 Roadmap</h2>
                <h3><strong>v1.1.0</strong> (Next Release)</h3>
                <ul className="list-none pl-0">
                  <li><input type="checkbox" disabled className="mr-2" /> Enhanced password manager</li>
                  <li><input type="checkbox" disabled className="mr-2" /> Browser extensions support</li>
                  <li><input type="checkbox" disabled className="mr-2" /> Sync across devices</li>
                  <li><input type="checkbox" disabled className="mr-2" /> Advanced privacy controls</li>
                  <li><input type="checkbox" disabled className="mr-2" /> Developer tools integration</li>
                </ul>
                
                <h3><strong>v1.2.0</strong> (Future)</h3>
                <ul className="list-none pl-0">
                  <li><input type="checkbox" disabled className="mr-2" /> Mobile app companion</li>
                  <li><input type="checkbox" disabled className="mr-2" /> Cloud sync</li>
                  <li><input type="checkbox" disabled className="mr-2" /> Advanced security features</li>
                  <li><input type="checkbox" disabled className="mr-2" /> Performance optimizations</li>
                  <li><input type="checkbox" disabled className="mr-2" /> Accessibility improvements</li>
                </ul>

              </div>
          </div>
        </main>
      </div>

    </div>
  );
}
