import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Home, BookOpen, Layers, ChevronRight, Terminal, Beaker } from 'lucide-react';
import { CodeBlock } from '@/components/CodeBlock';

export default function TestArchitectureDoc() {
  return (
    <div className="min-h-screen bg-bg-primary text-gray-300 antialiased selection:bg-emerald-500/30 selection:text-emerald-200">
      {/* Background Elements */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[url('/resources/web/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] opacity-20"></div>
        <div className="absolute top-0 right-1/4 w-[50rem] h-[50rem] bg-pink-500/10 rounded-full blur-[120px] mix-blend-screen pointer-events-none animate-pulse-slow"></div>
        <div className="absolute bottom-1/4 left-1/4 w-[40rem] h-[40rem] bg-emerald-500/10 rounded-full blur-[100px] mix-blend-screen pointer-events-none"></div>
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
                <Link href="/docs/architecture" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6">Architecture</Link>
                <Link href="/docs/test" className="flex items-center gap-3 px-3 py-2 text-sm text-pink-400 bg-pink-500/10 rounded-lg transition-all border-l-2 border-pink-500 pl-6">Testing Architecture</Link>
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
              <div className="w-20 h-20 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-center shrink-0 shadow-lg shadow-pink-500/10">
                <Beaker className="w-10 h-10 text-pink-400" />
              </div>
              <div>
                <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-400 tracking-tight">Testing Infrastructure</h1>
                <p className="text-pink-400 mt-2 text-sm font-mono tracking-wide">Test Coverage & File Architecture</p>
              </div>
            </div>

            <div className="prose prose-invert prose-pink max-w-none prose-h2:border-b prose-h2:border-white/10 prose-h2:pb-2 prose-h3:text-pink-400 prose-a:text-pink-400 hover:prose-a:text-pink-300 prose-pre:bg-[#12121a] prose-pre:border prose-pre:border-white/5 prose-pre:rounded-xl">

              <h1>ZepraBrowser Testing Architecture</h1>
              <p>Zepra has C++ tests for the browser and its engines, tests that drive the real browser on a virtual display, and tools that compare it with Chrome and with the JavaScript standard. On 29 December 2026 all 1,613 tests that ran passed. Two more need the live network and are turned off.</p>

              <h2>▶️ Running the Tests</h2>
              <p>Build the browser and run everything, or run the suite again on a finished build:</p>

              <CodeBlock language="bash" code={`./build.sh --test
ctest --test-dir build_ninja --output-on-failure

# One suite only
ctest --test-dir build_ninja -R WebCoreLayoutTests --output-on-failure`} />

              <p>Tests that open the real browser need <code>Xvfb</code>, and some also need Python 3. They are skipped when <code>Xvfb</code> is missing.</p>

              <h2>🎯 Overall Test Tree</h2>
              <p>The <code>test/</code> directory holds the tests for networking, cryptography, the DOM, CSS and layout, media, the browser&apos;s own features and ZepraScript. These are its main parts:</p>

              <CodeBlock language="bash" code={`Zepra/test/
├── CMakeLists.txt                      # Every test target
├── nxhttp_tests.cpp                    # HTTP, URLs, keep-alive, DNS cache
├── nxhttp_security_test.cpp            # Hostile URLs, host names and HTTP/2 frames
├── nxcrypto_tests.cpp                  # Cryptography
├── cookie_policy_tests.cpp             # SameSite, HttpOnly, Secure
├── cookie_store_hsts_test.cpp          # The cookie file and the HSTS store
├── security_policy_test.cpp            # CORS, URL schemes, Referer and Origin
├── frame_policy_test.cpp               # X-Frame-Options and frame rules of CSP
├── http_cache_test.cpp                 # HTTP cache
├── parser_robustness_tests.cpp         # Hostile HTML, CSS and JavaScript
├── computed_style_tests.cpp            # getComputedStyle
├── layout_geometry_tests.cpp           # Sizes and positions scripts read
├── webcore_*_tests.cpp                 # DOM, layout, media, workers, frames, IndexedDB, WebSocket ...
├── devtools_*_tests.cpp                # Developer tools models
├── nxrender_tests.cpp                  # The renderer
├── nxmedia_tests.cpp                   # Audio and video decoding
├── vault_tests.cpp                     # The encrypted password vault
├── session_store_test.cpp              # Session restore
├── tab_unload_tests.cpp                # Unloading of background tabs
├── packs_test.cpp                      # Zepra packs
├── crashtest/                          # Pages that once crashed the browser, or could
├── securitytest/                       # Cookie rules in the real browser
├── layouttest/                         # Forms, frames and style reads in the real browser
├── manualtest/                         # Pages to open and check by hand
├── neolyx/                             # The NeolyxOS port, tested on Linux
└── zeprascript/                        # The JavaScript engine`} />

              <h2>🗑️ Garbage Collection</h2>
              <p>The collector that runs in the browser is tested in <code>test/zeprascript/unit/</code>:</p>
              <ul>
                <li><code>gc_cell_tests.cpp</code> - Which objects are kept, which are freed, and when.</li>
                <li><code>gc_tests.cpp</code> and <code>gc_concurrent_stress_test.cpp</code> - Basic and stress tests.</li>
                <li><code>cell_blocks_tests.cpp</code> - Small objects stored in blocks of one size.</li>
                <li><code>property_table_tests.cpp</code> - The compact table that holds an object&apos;s properties.</li>
                <li><code>engine_memory_tests.cpp</code>, <code>lazy_compile_tests.cpp</code> and <code>bytecode_flush_tests.cpp</code> - Memory used by the engine and by compiled functions.</li>
              </ul>
              <p>Several webCore suites also run a second and third time with extra collector checks. These stop the test when a freed object is used, or when the collector missed a reference.</p>
              <p><strong>Note:</strong> the <code>gc_*_test.cpp</code> files directly in <code>test/</code>, such as <code>gc_nursery_test.cpp</code>, belong to an earlier design. They are not part of the build.</p>

              <hr />

              <h2>🦓 ZepraScript Engine Test Suite</h2>
              <p>The engine&apos;s tests build into two programs, <code>zeprascript-unit-tests</code> and <code>zeprascript-integration-tests</code>:</p>

              <CodeBlock language="bash" code={`Zepra/test/zeprascript/
├── CMakeLists.txt
├── unit/                               # Built into zeprascript-unit-tests
│   ├── lexer_tests.cpp, parser_tests.cpp
│   ├── early_error_tests.cpp, syntax_error_tests.cpp
│   ├── vm_tests.cpp, vm_stack_tests.cpp, vm_stress_test.cpp
│   ├── async_tests.cpp, generator_tests.cpp, class_tests.cpp
│   ├── array_tests.cpp, typed_array_tests.cpp, iterator_helpers_tests.cpp
│   ├── regexp_tests.cpp, regexp_syntax_tests.cpp, intl_tests.cpp
│   ├── debugger_tests.cpp              # Pausing and stepping scripts
│   ├── realm_tests.cpp                 # Pages and frames with their own globals
│   ├── real_library_tests.cpp          # Code patterns from real libraries
│   └── ...                             # Garbage collector, memory, stress and more
├── integration/                        # Built into zeprascript-integration-tests
│   ├── conformance_test.cpp            # Runs the cases in conformance/
│   ├── script_context_test.cpp
│   ├── canvas_bindings_test.cpp
│   ├── webgl_bindings_test.cpp
│   └── ...
├── conformance/                        # Language, built-in and promise cases
├── gc/verify_corpus.js                 # Runs with a collection at every task
└── repl/                               # How errors are reported`} />

              <p><strong>Note:</strong> <code>JITTests.cpp</code> and <code>wasm_tests.cpp</code> test code in the engine that web pages do not use yet. Scripts run in the bytecode interpreter, and pages have no WebAssembly.</p>

              <h2>📏 Measuring Against the Standard and Chrome</h2>
              <ul>
                <li><code>source/zepraScript/tools/test262/run.sh</code> - test262, the JavaScript standard&apos;s own test suite. Zepra passes 41,309 of 46,832 tests (88.2%), with no crashes or timeouts.</li>
                <li><code>tools/render-compat/compare.py</code> - Loads small test pages in Zepra and in Chrome, then compares positions and pixels. 109 of 120 cases match.</li>
                <li><code>tools/beta-sweep/run.sh</code> - Loads the 25 beta sites and reports crashes, script errors, memory and load times. <code>--memory</code> opens ten sites at once, and <code>--soak 60</code> leaves one tab idle for an hour.</li>
              </ul>

              <h2>🔁 Checks on Pull Requests</h2>
              <p>The workflow in <code>.github/workflows/ci.yml</code> has jobs that build Zepra on Linux, Windows and macOS. Another Linux job runs test suites with AddressSanitizer and UndefinedBehaviorSanitizer, which find memory errors. Recent changes were tested on Linux only.</p>
              
              <hr />
              <p><strong>Last Updated:</strong> 2026-12-30 <br />
                <strong>Version:</strong> 0.1.0-beta (due 1 January 2027) <br />
                <strong>Maintainer:</strong> Swanaya</p>

            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
