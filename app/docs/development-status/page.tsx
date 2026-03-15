import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Home, BookOpen, Layers, Settings, FileText, CheckCircle, Clock } from 'lucide-react';

export default function DevelopmentStatusDoc() {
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
                <Link href="/docs/development-status" className="flex items-center gap-3 px-3 py-2 text-sm text-emerald-400 bg-emerald-500/10 rounded-lg transition-all border-l-2 border-emerald-500">
                  <CheckCircle className="w-4 h-4" /> Development Status
                </Link>
              </div>
            </div>
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-500 px-3">Overview</span>
              <div className="mt-2 space-y-1">
                <Link href="/docs/guide" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6">Developer Guide</Link>
                <Link href="/docs/architecture" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6">Architecture</Link>
                <Link href="/docs/filetree" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6">Complete File Tree</Link>
                <Link href="/docs/devtools" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6">Developer Tools</Link>
                <Link href="/docs/security" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6">Security Model</Link>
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
                      <svg className="w-10 h-10 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                  </div>
                  <div>
                      <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-400 tracking-tight">Development Status</h1>
                      <p className="text-emerald-400 mt-2 text-sm font-mono tracking-wide">Project Progress & Roadmap</p>
                  </div>
              </div>

              <div className="prose prose-invert prose-emerald min-w-full max-w-none prose-h2:border-b prose-h2:border-white/10 prose-h2:pb-2 prose-h3:text-emerald-400 prose-a:text-emerald-400 hover:prose-a:text-emerald-300 prose-pre:bg-[#12121a] prose-pre:border prose-pre:border-white/5 prose-pre:rounded-xl">

                <h1>Zepra Browser Development Status</h1>
                <h2>🎯 Project Overview</h2>
                <p>Zepra Browser is a cross-platform lightweight web browser built with C++ and SDL2, featuring an integrated KetiveeSearch engine. The project aims to provide a fast, privacy-focused browsing experience.</p>
                
                <h2>✅ Completed Components</h2>
                <h3>1. Project Structure &amp; Build System</h3>
                <ul>
                  <li><strong>CMakeLists.txt</strong>: Complete build configuration with platform-specific settings</li>
                  <li><strong>Build Scripts</strong>: <code>build.bat</code> (Windows) and <code>build.sh</code> (Linux/macOS)</li>
                  <li><strong>Project Organization</strong>: Proper directory structure with headers and source files</li>
                  <li><strong>Dependencies</strong>: SDL2, OpenGL, libcurl, nlohmann/json integration</li>
                </ul>

                <h3>2. Core Types &amp; Constants</h3>
                <ul>
                  <li><strong><code>include/common/types.h</code></strong>: Fundamental data types (String, Color, DOM nodes, etc.)</li>
                  <li><strong><code>include/common/constants.h</code></strong>: Browser constants, UI dimensions, network settings</li>
                  <li><strong>Type Safety</strong>: Strong typing throughout the codebase</li>
                </ul>

                <h3>3. HTML Parser Engine</h3>
                <ul>
                  <li><strong><code>include/engine/html_parser.h</code></strong>: Complete HTML parsing interface</li>
                  <li><strong><code>src/engine/html_parser.cpp</code></strong>: Full implementation with:
                    <ul>
                      <li>DOM node classes (DocumentNode, ElementNode, TextNode)</li>
                      <li>HTML tokenizer and parser</li>
                      <li>Attribute handling and text extraction</li>
                      <li>HTML escaping/unescaping utilities</li>
                      <li>Node traversal and querying methods</li>
                    </ul>
                  </li>
                </ul>

                <h3>4. KetiveeSearch Engine</h3>
                <ul>
                  <li><strong><code>include/search/ketivee_search.h</code></strong>: Search engine interface</li>
                  <li><strong><code>src/search/ketivee_search.cpp</code></strong>: Complete implementation with:
                    <ul>
                      <li>HTTP client integration (libcurl)</li>
                      <li>JSON parsing (nlohmann/json)</li>
                      <li>Local and hybrid search capabilities</li>
                      <li>Search history and bookmarks</li>
                      <li>Query suggestions and trending searches</li>
                      <li>Multiple search types (web, images, videos, news, documents)</li>
                    </ul>
                  </li>
                </ul>

                <h3>5. Window Management</h3>
                <ul>
                  <li><strong><code>include/ui/window.h</code></strong>: Cross-platform window management</li>
                  <li><strong><code>src/ui/window.cpp</code></strong>: SDL2-based implementation with:
                    <ul>
                      <li>Window creation and management</li>
                      <li>OpenGL context handling</li>
                      <li>Event processing and callbacks</li>
                      <li>Browser-specific UI rendering</li>
                      <li>Keyboard shortcuts and input handling</li>
                    </ul>
                  </li>
                </ul>

                <h3>6. Tab Management Interface</h3>
                <ul>
                  <li><strong><code>include/ui/tab_manager.h</code></strong>: Complete tab management system</li>
                  <li>Tab lifecycle management</li>
                  <li>Navigation history</li>
                  <li>Tab events and callbacks</li>
                  <li>Tab groups and organization</li>
                </ul>

                <h3>7. Network Layer</h3>
                <ul>
                  <li><strong><code>include/net/http.h</code></strong>: Comprehensive HTTP client interface</li>
                  <li>HTTP request/response handling</li>
                  <li>Cookie management</li>
                  <li>SSL/TLS support</li>
                  <li>URL parsing and utilities</li>
                </ul>

                <h3>8. Testing Framework</h3>
                <ul>
                  <li><strong><code>test/test_basic.cpp</code></strong>: Comprehensive test suite</li>
                  <li>Unit tests for all major components</li>
                  <li>Integration tests for HTML parsing and search</li>
                  <li>Build integration with CMake</li>
                </ul>

                <h3>9. Main Application</h3>
                <ul>
                  <li><strong><code>src/main.cpp</code></strong>: Application entry point</li>
                  <li>SDL2 initialization</li>
                  <li>Component testing and demonstration</li>
                  <li>Basic window rendering</li>
                </ul>
                
                <h2>🔧 Current Features</h2>
                <h3>HTML Parsing</h3>
                <ul>
                  <li>✅ Parse HTML documents into DOM tree</li>
                  <li>✅ Extract titles, links, and content</li>
                  <li>✅ Handle HTML entities and escaping</li>
                  <li>✅ Support for complex HTML structures</li>
                </ul>
                <h3>Search Engine</h3>
                <ul>
                  <li>✅ HTTP-based web search</li>
                  <li>✅ Local search with relevance scoring</li>
                  <li>✅ Hybrid search combining local and web results</li>
                  <li>✅ Search history and bookmarks</li>
                  <li>✅ Query suggestions and trending searches</li>
                  <li>✅ Multiple search types (web, images, videos, news, documents)</li>
                </ul>
                <h3>Window Management</h3>
                <ul>
                  <li>✅ Cross-platform window creation</li>
                  <li>✅ OpenGL rendering context</li>
                  <li>✅ Event handling and callbacks</li>
                  <li>✅ Browser UI layout (tab bar, address bar, toolbar)</li>
                  <li>✅ Keyboard shortcuts (Ctrl+T, Ctrl+W, Ctrl+R, etc.)</li>
                </ul>
                <h3>Build System</h3>
                <ul>
                  <li>✅ Cross-platform CMake configuration</li>
                  <li>✅ Platform-specific dependency handling</li>
                  <li>✅ Test integration</li>
                  <li>✅ Installation and packaging</li>
                </ul>
                
                <h2>🚧 In Progress / Partially Implemented</h2>
                <h3>1. Tab Manager Implementation</h3>
                <ul>
                  <li><strong>Status</strong>: Header complete, implementation needed</li>
                  <li><strong>Next Steps</strong>: Implement tab lifecycle, navigation, and state management</li>
                </ul>
                <h3>2. HTTP Client Implementation</h3>
                <ul>
                  <li><strong>Status</strong>: Header complete, implementation needed</li>
                  <li><strong>Next Steps</strong>: Implement libcurl-based HTTP client with proper error handling</li>
                </ul>
                <h3>3. Browser UI Rendering</h3>
                <ul>
                  <li><strong>Status</strong>: Basic OpenGL rendering implemented</li>
                  <li><strong>Next Steps</strong>: Implement proper UI library integration (Dear ImGui, etc.)</li>
                </ul>
                
                <h2>📋 Next Steps (Priority Order)</h2>
                <h3>High Priority</h3>
                <ol>
                  <li><strong>Complete Tab Manager Implementation</strong>
                    <ul>
                      <li>Tab creation, navigation, and state management</li>
                      <li>Integration with window management</li>
                      <li>Tab persistence and restoration</li>
                    </ul>
                  </li>
                  <li><strong>Implement HTTP Client</strong>
                    <ul>
                      <li>Complete libcurl integration</li>
                      <li>Proper error handling and retry logic</li>
                      <li>Cookie and session management</li>
                    </ul>
                  </li>
                  <li><strong>Add CSS Engine</strong>
                    <ul>
                      <li>CSS parsing and rule matching</li>
                      <li>Style computation and inheritance</li>
                      <li>Layout engine integration</li>
                    </ul>
                  </li>
                </ol>

                <h3>Medium Priority</h3>
                <ol>
                  <li><strong>Implement Rendering Engine</strong>
                    <ul>
                      <li>Text rendering with proper fonts</li>
                      <li>Image loading and display</li>
                      <li>Layout and positioning</li>
                    </ul>
                  </li>
                  <li><strong>Add JavaScript Runtime</strong>
                    <ul>
                      <li>Basic JavaScript execution</li>
                      <li>DOM manipulation APIs</li>
                      <li>Event handling</li>
                    </ul>
                  </li>
                  <li><strong>Enhance Search Engine</strong>
                    <ul>
                      <li>Real search API integration</li>
                      <li>Advanced filtering and sorting</li>
                      <li>Search result caching</li>
                    </ul>
                  </li>
                </ol>

                <h3>Low Priority</h3>
                <ol>
                  <li><strong>Add Developer Tools</strong>
                    <ul>
                      <li>DOM inspector</li>
                      <li>Network monitor</li>
                      <li>Console and debugging</li>
                    </ul>
                  </li>
                  <li><strong>Performance Optimizations</strong>
                    <ul>
                      <li>Memory management improvements</li>
                      <li>Rendering optimizations</li>
                      <li>Caching strategies</li>
                    </ul>
                  </li>
                </ol>
                
                <h2>🛠️ Development Environment</h2>
                <h3>Required Dependencies</h3>
                <ul>
                  <li><strong>C++17</strong> compatible compiler</li>
                  <li><strong>CMake</strong> 3.16 or later</li>
                  <li><strong>SDL2</strong> development libraries</li>
                  <li><strong>OpenGL</strong> development libraries</li>
                  <li><strong>libcurl</strong> development libraries</li>
                  <li><strong>nlohmann/json</strong> (header-only, included)</li>
                </ul>
                <h3>Platform Support</h3>
                <ul>
                  <li>✅ <strong>Windows</strong>: Visual Studio 2019+ or MinGW</li>
                  <li>✅ <strong>Linux</strong>: GCC 7+ or Clang 6+</li>
                  <li>✅ <strong>macOS</strong>: Xcode 10+ or Clang</li>
                </ul>
                <h3>Build Instructions</h3>
<pre><code className="language-bash"># Windows
./build.bat

# Linux/macOS
./build.sh

# Manual build
mkdir build && cd build
cmake ..
make
</code></pre>
                
                <h2>🧪 Testing</h2>
                <h3>Running Tests</h3>
<pre><code className="language-bash"># Build and run tests
cd build
make
./zepra_test

# Or use CTest
ctest --verbose
</code></pre>
                <h3>Test Coverage</h3>
                <ul>
                  <li>✅ Basic types and constants</li>
                  <li>✅ HTML parsing functionality</li>
                  <li>✅ Search engine operations</li>
                  <li>✅ Window management</li>
                  <li>✅ Utility functions</li>
                </ul>
                
                <h2>📊 Code Quality</h2>
                <h3>Standards</h3>
                <ul>
                  <li><strong>C++17</strong> standard compliance</li>
                  <li><strong>Modern C++</strong> practices (smart pointers, RAII, etc.)</li>
                  <li><strong>Cross-platform</strong> compatibility</li>
                  <li><strong>Error handling</strong> with proper exception safety</li>
                  <li><strong>Memory management</strong> with RAII and smart pointers</li>
                </ul>
                <h3>Documentation</h3>
                <ul>
                  <li><strong>Header documentation</strong> for all public APIs</li>
                  <li><strong>Inline comments</strong> for complex algorithms</li>
                  <li><strong>README.md</strong> with comprehensive project overview</li>
                  <li><strong>Build instructions</strong> for all platforms</li>
                </ul>
                
                <h2>🎯 Success Metrics</h2>
                <h3>Current Status</h3>
                <ul>
                  <li>✅ <strong>Core Architecture</strong>: Complete and well-designed</li>
                  <li>✅ <strong>HTML Parsing</strong>: Fully functional</li>
                  <li>✅ <strong>Search Engine</strong>: Feature-complete with HTTP support</li>
                  <li>✅ <strong>Window Management</strong>: Basic functionality working</li>
                  <li>✅ <strong>Build System</strong>: Cross-platform and robust</li>
                  <li>✅ <strong>Testing</strong>: Comprehensive test suite</li>
                </ul>
                <h3>Next Milestones</h3>
                <ol>
                  <li><strong>Tab Management</strong>: Complete implementation</li>
                  <li><strong>HTTP Client</strong>: Full network layer</li>
                  <li><strong>CSS Engine</strong>: Style and layout support</li>
                  <li><strong>Rendering</strong>: Visual content display</li>
                  <li><strong>JavaScript</strong>: Dynamic content support</li>
                </ol>
                
                <h2>🤝 Contributing</h2>
                <p>The project is well-structured for contributions:
                - Clear separation of concerns
                - Comprehensive header documentation
                - Test-driven development approach
                - Cross-platform compatibility
                - Modern C++ practices</p>
                
                <h2>📈 Future Vision</h2>
                <p>Zepra Browser aims to become a lightweight, privacy-focused alternative to mainstream browsers, with:
                - Fast startup and rendering
                - Minimal resource usage
                - Privacy-first design
                - Cross-platform compatibility
                - Extensible architecture</p>
                <p>The current implementation provides a solid foundation for achieving these goals.</p>

              </div>
          </div>
        </main>
      </div>

    </div>
  );
}
