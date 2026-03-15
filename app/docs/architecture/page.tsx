import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Home, BookOpen, Layers, ChevronRight } from 'lucide-react';
import { CodeBlock } from '@/components/CodeBlock';

export default function ArchitectureDoc() {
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
                <Link href="/docs/guide" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all">
                  <BookOpen className="w-4 h-4" /> Developer Guide
                </Link>
              </div>
            </div>
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-500 px-3">Overview</span>
              <div className="mt-2 space-y-1">
                <Link href="/docs/architecture" className="flex items-center gap-3 px-3 py-2 text-sm text-emerald-400 bg-emerald-500/10 rounded-lg transition-all border-l-2 border-emerald-500 pl-6">Architecture</Link>
                <Link href="/docs/filetree" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6">Complete File Tree</Link>
                <Link href="/docs/devtools" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6">Developer Tools</Link>
                <a href="/docs/security" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6">Security Model</a>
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
                <Layers className="w-10 h-10 text-emerald-400" />
              </div>
              <div>
                <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-400 tracking-tight">Architecture</h1>
                <p className="text-emerald-400 mt-2 text-sm font-mono tracking-wide">Architecture</p>
              </div>
            </div>

            <div className="prose prose-invert prose-emerald max-w-none prose-h2:border-b prose-h2:border-white/10 prose-h2:pb-2 prose-h3:text-emerald-400 prose-a:text-emerald-400 hover:prose-a:text-emerald-300 prose-pre:bg-[#12121a] prose-pre:border prose-pre:border-white/5 prose-pre:rounded-xl">

              <h1>ZepraBrowser - Complete Architecture</h1>
              <p><strong>Integration with Existing Project Structure</strong></p>

              <h2>Current Project Location</h2>
              <pre><code>~/Documents/zeprabrowser/</code></pre>

              <h2>🎯 Architecture Overview</h2>
              <pre><code>
                {`┌─────────────────────────────────────────────────────────────────┐
│                      ZepraBrowser Application                    │
│                                                                  │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐  ┌──────────┐ │
│  │ Tabs/UI    │  │ DevTools   │  │ Extensions │  │ Settings │ │
│  │ Manager    │  │ Native UI  │  │ Manager    │  │ Panel    │ │
│  └─────┬──────┘  └─────┬──────┘  └─────┬──────┘  └────┬─────┘ │
│        │               │               │              │        │
└────────┼───────────────┼───────────────┼──────────────┼────────┘
         │               │               │              │
         └───────────────┴───────────────┴──────────────┘
                         │
         ┌───────────────▼────────────────────┐
         │      Browser Engine (Zepra)        │
         │  • Rendering Engine                │
         │  • JavaScript Engine (ZebraScript) │
         │  • Networking Stack                │
         │  • Storage/Cache                   │
         └───────────────┬────────────────────┘
                         │
         ┌───────────────▼────────────────────┐
         │         Platform Layer             │
         │  • OS Integration                  │
         │  • GPU Acceleration                │
         │  • Process Sandboxing              │
         └────────────────────────────────────┘`}
              </code></pre>

              <h2>📁 Integrated Project Structure</h2>
              <div className="bg-[#12121a] rounded-xl overflow-hidden border border-white/10 shadow-xl my-8">
                <pre className="!m-0 !bg-transparent text-sm leading-relaxed text-blue-200 p-6 overflow-x-auto"><code>
                  {`zeprabrowser/
├── CMakeLists.txt                              # ROOT BUILD
├── Architecture.md                             # Architecture docs
├── README.md
│
├── source/                                     # === NEW ARCHITECTURE ===
│   │
│   ├── ThirdParty/                            # External dependencies
│   ├── aiEngine/                              # AI integration & LLM APIs
│   ├── bin/                                   # Built executables
│   ├── devtools/                              # Developer tools, debugger GUI
│   ├── extensions/                            # Extension system & sandbox
│   ├── integration/                           # Service integrations
│   ├── main.cpp                               # Application Entry
│   ├── media/                                 # Audio/Video processing
│   ├── networking/                            # Network stack, sockets
│   ├── nxbase/                                # NeolyxOS Base components
│   ├── nxcrypto/                              # Cryptography, TLS/SSL
│   ├── nxhttp/                                # HTTP/HTTP2 parser & client
│   ├── nxjson/                                # JSON parsing & generation
│   ├── nxrender-cpp/                          # Core rendering logic (C++)
│   ├── nxsvg_wrapper.cpp                      # SVG Rendering Support
│   ├── nxxml/                                 # XML/DOM parsing
│   ├── platform/                              # Cross-platform abstractions
│   ├── privacy/                               # Privacy & tracking protection
│   ├── sandbox/                               # IPC sandboxing model
│   ├── storage/                               # LocalStorage, IndexedDB, Cache
│   ├── webCore/                               # Core layout and rendering
│   ├── webGpu/                                # WebGL & WebGPU implementation
│   ├── webapp/                                # Progressive Web PWA
│   ├── zepraEngine/                           # Browser shell & core UI
│   └── zepraScript/                           # ⚠️ JavaScript Engine Core
│
├── config/                                    # Configuration files
├── docs/                                      # Documentation
├── tools/                                     # Dev tools
└── zepra.ketivee.com/                         # Branding assets`}
                </code></pre>
              </div>

              <h2>🏗️ Component Architecture</h2>
              <h3>1. Browser Core Stack</h3>
              <pre><code>
                {`┌────────────────────────────────────────┐
│          Application Layer             │
│  • Tab Management                      │
│  • Window Management                   │
│  • User Interface                      │
│  • Settings & Preferences              │
└──────────────┬─────────────────────────┘
               │
┌──────────────▼─────────────────────────┐
│         Browser Engine Layer           │
│  ┌──────────────┐  ┌────────────────┐ │
│  │  Rendering   │  │  JavaScript    │ │
│  │  Engine      │◄─┤  Engine        │ │
│  │  (WebCore)   │  │  (ZebraScript) │ │
│  └──────┬───────┘  └────────────────┘ │
│         │                              │
│  ┌──────▼───────┐  ┌────────────────┐ │
│  │  Layout      │  │  Networking    │ │
│  │  Engine      │  │  Stack         │ │
│  └──────┬───────┘  └────────────────┘ │
│         │                              │
│  ┌──────▼───────┐  ┌────────────────┐ │
│  │  Paint       │  │  Storage       │ │
│  │  & Graphics  │  │  System        │ │
│  └──────────────┘  └────────────────┘ │
└──────────────┬─────────────────────────┘
               │
┌──────────────▼─────────────────────────┐
│          Platform Layer                │
│  • OS Integration                      │
│  • GPU Acceleration (WebGPU)           │
│  • Process Sandboxing                  │
│  • IPC (Inter-Process Communication)   │
└────────────────────────────────────────┘`}
              </code></pre>

              <h3>2. Page Loading Pipeline</h3>
              <pre><code>
                {`User Types URL
      ↓
Navigation Controller
      ↓
DNS Resolution
      ↓
HTTP Request → HTTP Response
      ↓
HTML Parser → DOM Tree
      ↓
CSS Parser → CSSOM Tree
      ↓
JavaScript Execution (ZebraScript)
      ↓
DOM + CSSOM → Render Tree
      ↓
Layout Engine → Layout Tree
      ↓
Paint Engine → Display List
      ↓
Compositing → GPU Layers
      ↓
Screen Display`}
              </code></pre>

              <h3>3. Multi-Process Architecture</h3>
              <pre><code>
                {`┌─────────────────────────────────────────────────────────┐
│                   Browser Process                        │
│  • Main UI                                              │
│  • Tab Management                                       │
│  • Network Service                                      │
│  • Storage Service                                      │
└───┬─────────────────┬─────────────────┬────────────────┘
    │                 │                 │
    │ IPC             │ IPC             │ IPC
    │                 │                 │
┌───▼──────────┐  ┌───▼──────────┐  ┌──▼──────────────┐
│  Renderer    │  │  Renderer    │  │  GPU Process    │
│  Process 1   │  │  Process 2   │  │                 │
│  (Tab 1)     │  │  (Tab 2)     │  │  • Compositing  │
│              │  │              │  │  • Rendering    │
│  • WebCore   │  │  • WebCore   │  │  • 3D Graphics  │
│  • JS Engine │  │  • JS Engine │  │                 │
└──────────────┘  └──────────────┘  └─────────────────┘`}
              </code></pre>

              <h2>🔗 Integration Points</h2>
              <h3>ZebraScript ↔ WebCore Integration</h3>
              <CodeBlock language="cpp" code={`// source/webCore/src/dom/document.cpp
#include "zeprascript/runtime/vm.hpp"
#include "zeprascript/browser/window.hpp"

namespace WebCore {

class Document {
private:
    // JavaScript VM instance
    std::unique_ptr<Zepra::Runtime::VM> js_vm_;

public:
    void initializeJavaScript() {
        js_vm_ = Zepra::Runtime::VM::create();

        // Expose DOM to JavaScript
        auto* window = js_vm_->getGlobalObject();
        window->setProperty("document", this);
    }

    void executeScript(const std::string& code) {
        js_vm_->execute(code);
    }
};

} // namespace WebCore`} />

              <h3>WebCore ↔ Platform Integration</h3>
              <CodeBlock language="cpp" code={`// source/platform/include/platform/window_system.hpp
namespace Platform {

class WindowSystem {
public:
    virtual void createWindow() = 0;
    virtual void destroyWindow() = 0;
    virtual void setTitle(const std::string& title) = 0;
    virtual void resize(int width, int height) = 0;
};

// Platform-specific implementations
#ifdef _WIN32
class WindowSystemWin : public WindowSystem { /* ... */ };
#elif defined(__linux__)
class WindowSystemLinux : public WindowSystem { /* ... */ };
#elif defined(__APPLE__)
class WindowSystemMacOS : public WindowSystem { /* ... */ };
#endif

} // namespace Platform`} />

              <h2>📊 Root CMakeLists.txt Integration</h2>
              <CodeBlock language="cmake" code={`cmake_minimum_required(VERSION 3.20)
project(ZepraBrowser VERSION 1.0.0 LANGUAGES CXX)

set(CMAKE_CXX_STANDARD 20)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

# Options
option(ZEPRA_BUILD_TESTS "Build tests" ON)
option(ZEPRA_BUILD_DEVTOOLS "Build DevTools" ON)
option(ZEPRA_ENABLE_GPU "Enable GPU acceleration" ON)
option(ZEPRA_ENABLE_EXTENSIONS "Enable extension support" ON)

# Browser Components (in source/)
add_subdirectory(source/zepraScript)      # JavaScript Engine
add_subdirectory(source/webCore)          # Rendering Engine
add_subdirectory(source/webGpu)           # GPU Acceleration
add_subdirectory(source/zepraEngine)      # Browser Window/UI
add_subdirectory(source/networking)       # Network Stack
add_subdirectory(source/storage)          # Storage System
add_subdirectory(source/platform)         # Platform Layer
add_subdirectory(source/sandbox)          # Sandboxing
add_subdirectory(source/extensions)       # Extensions
add_subdirectory(source/media)            # Media Support
add_subdirectory(source/devtools)         # DevTools

# Legacy Components (in src/ and include/)
add_subdirectory(src/auth)
add_subdirectory(src/config)
add_subdirectory(src/search)

# Main Browser Application
add_executable(ZepraBrowser
    src/main.cpp
    src/core/zepra_core.cpp
    src/ui/window.cpp
    src/ui/tab_manager.cpp
    # ... other sources
)

target_link_libraries(ZepraBrowser
    PRIVATE
        zepra-script          # JavaScript Engine
        web-core              # Rendering Engine
        zepra-engine          # Browser Window
        networking            # HTTP/WebSocket
        storage               # LocalStorage/IndexedDB
        platform              # OS Integration
        sandbox               # Security
        extensions            # Extension System
        media                 # Audio/Video
        devtools              # Developer Tools
)

# Tests
if(ZEPRA_BUILD_TESTS)
    add_subdirectory(tests)
endif()`} />

              <hr />

              <h2>🔧 Build Instructions</h2>
              <h3>Prerequisites</h3>
              <CodeBlock language="bash" code={`# Ubuntu/Debian
sudo apt install cmake ninja-build libsdl2-dev libcurl4-openssl-dev \\
    libjson-c-dev libssl-dev libsqlite3-dev

# macOS
brew install cmake ninja sdl2 curl openssl sqlite`} />

              <h3>Build Commands</h3>
              <CodeBlock language="bash" code={`# Configure
cmake -B build -G Ninja \\
    -DZEPRA_BUILD_TESTS=ON \\
    -DZEPRA_ENABLE_GPU=ON

# Build
cmake --build build -j$(nproc)

# Run
./build/bin/ZepraBrowser`} />

              <h3>Component-Only Builds</h3>
              <CodeBlock language="bash" code={`# Build only ZepraScript
cmake --build build --target zepra-script

# Build only Browser Window Demo
cmake --build build --target zepra-browser`} />

              <hr />

              <h2>📊 File Summary</h2>
              <p className="text-sm text-gray-400 mb-4">Click on the component names below to view the detailed file tree, internal architecture, and API documentation for each subsystem.</p>
              <table>
                <thead>
                  <tr>
                    <th>Component / Documentation</th>
                    <th>Location</th>
                    <th>Files</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <Link href="/docs/zeprascript" className="text-emerald-400 hover:text-emerald-300 font-bold inline-flex items-center gap-1 transition-colors">
                        ZepraScript <ChevronRight className="w-3 h-3" />
                      </Link>
                    </td>
                    <td><code>source/zepraScript/</code></td>
                    <td>1392</td>
                    <td>✅ Complete</td>
                  </tr>
                  <tr>
                    <td>
                      <Link href="/docs/webcore" className="text-emerald-400 hover:text-emerald-300 font-bold inline-flex items-center gap-1 transition-colors">
                        WebCore <ChevronRight className="w-3 h-3" />
                      </Link>
                    </td>
                    <td><code>source/webCore/</code></td>
                    <td>10</td>
                    <td>✅ Implemented</td>
                  </tr>
                  <tr>
                    <td>
                      <Link href="/docs/zepraengine" className="text-emerald-400 hover:text-emerald-300 font-bold inline-flex items-center gap-1 transition-colors">
                        ZepraEngine <ChevronRight className="w-3 h-3" />
                      </Link>
                    </td>
                    <td><code>source/zepraEngine/</code></td>
                    <td>31</td>
                    <td>✅ Implemented</td>
                  </tr>
                  <tr>
                    <td><strong>Browser Headers</strong></td>
                    <td><code>include/</code></td>
                    <td>30</td>
                    <td>✅ Complete</td>
                  </tr>
                  <tr>
                    <td><strong>Browser Sources</strong></td>
                    <td><code>src/</code></td>
                    <td>25</td>
                    <td>✅ Complete</td>
                  </tr>
                  <tr>
                    <td>
                      <Link href="/docs/test" className="text-emerald-400 hover:text-emerald-300 font-bold inline-flex items-center gap-1 transition-colors">
                        Tests <ChevronRight className="w-3 h-3" />
                      </Link>
                    </td>
                    <td><code>test/zeprascript/</code></td>
                    <td>72</td>
                    <td>✅ Complete</td>
                  </tr>
                  <tr>
                    <td><strong>TOTAL</strong></td>
                    <td></td>
                    <td><strong>~1500</strong></td>
                    <td>✅</td>
                  </tr>
                </tbody>
              </table>

              <hr />

              <h2>🚀 Current Status</h2>
              <h3>✅ Completed</h3>
              <ul>
                <li>ZepraScript JavaScript Engine (full implementation)</li>
                <li>WebCore Rendering Engine (DOM, CSS, Layout)</li>
                <li>Browser Window Demo (NXRENDER native X11/OpenGL)</li>
                <li>DevTools Protocol (Chrome CDP)</li>
                <li>Authentication System (Ketivee SSO)</li>
                <li><strong>Zepra Stack Libraries:</strong>
                  <ul>
                    <li>NxBase - Buffer, string, memory utilities</li>
                    <li>NxJSON - JSON parser/serializer</li>
                    <li>NxHTTP - HTTP client (replaces libcurl)</li>
                    <li>NxXML - XML/HTML parser</li>
                    <li>NxCrypto - TLS/crypto abstraction</li>
                  </ul>
                </li>
                <li><strong>ZepraWebView Developer Tools:</strong>
                  <ul>
                    <li>Console tab with real ZepraScript logs</li>
                    <li>Network tab with request monitoring</li>
                    <li>Security tab with CORS/TLS info</li>
                    <li>ConsoleLog, NetworkMonitor, SecurityChecker modules</li>
                  </ul>
                </li>
              </ul>

              <h3>🔄 In Progress</h3>
              <ul>
                <li>GPU Acceleration (WebGPU + NxGfx)</li>
                <li>NXRender widget integration</li>
                <li>HTML content rendering in viewport</li>
                <li>NXAudio browser integration</li>
              </ul>

              <h3>📋 Planned</h3>
              <ul>
                <li>Service Workers</li>
                <li>WebRTC</li>
                <li>PWA Support</li>
                <li>Extensions System</li>
                <li>WebAssembly execution</li>
              </ul>

              <hr />

              <h2>📝 Notes</h2>
              <ol>
                <li><strong>DO NOT MODIFY</strong> <code>source/zepraScript/</code> without careful consideration</li>
                <li>Browser tests require ZepraScript to be built first</li>
                <li>Use <code>FILETREE.md</code> for quick reference of all files</li>
                <li>See <code>docs/</code> for detailed API documentation</li>
                <li><strong>USE_ZEPRA_STACK=ON</strong> to build with custom libraries</li>
                <li><strong>USE_NXRENDER=ON</strong> for native X11/OpenGL rendering</li>
              </ol>

              <hr />
              <p><strong>Last Updated:</strong> 2025-12-14 <br />
                <strong>Version:</strong> 1.1.0 <br />
                <strong>Maintainer:</strong> Swanaya</p>

            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
