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
              <p>The ZepraBrowser project maintains a massive test suite scaling identically with core development. Test components are broadly organized into native C++ integration tests handling core DOM and browser integration alongside dedicated ZepraScript test environments.</p>

              <h2>🎯 Overall Test Tree</h2>
              <p>The core <code>test/</code> directory coordinates integration testing for networking, crypto, DOM, garbage collection algorithms, and rendering engines. <strong>26 total directories governing 108 test files exist today.</strong></p>

              <CodeBlock language="bash" code={`zeprabrowser/test/
├── browser_test_runner.cpp             # Central Test Orchestration
├── CMakeLists.txt                      # CMake Build Setup
├── dom_test.html                       # HTML Execution Tests
├── nxcrypto_tests.cpp                  # Native Cryptography Integration
├── nxhttp_security_test.cpp            # HTTP Protocol & Security Validation
├── nxhttp_tests.cpp                    # Native networking assertions
├── smart_ram_allocator_test.cpp        # RAM Memory Limiting Validation
├── test_basic.cpp                      # Core Application Base Setup
├── visual_test_nxsvg.cpp               # NX SVG Native Rendering Validation
├── demos/                              # App GUI Emulation
│   └── zepraEngine
│       ├── examples
│       │   ├── gl_demo.cpp             # Direct OpenGL Hardware Benchmarks
│       │   ├── webgl_demo.cpp          # WebGL Native Translation Sandbox
│       │   └── zepra_window_demo.cpp   # Full Desktop Application Pipeline Sandbox
│       └── src
│           ├── zepra_browser_app.cpp
│           └── zepra_browser_nxgfx.cpp
├── webexstest/                         # Extensions & Threading Tests
│   ├── connectest
│   └── crawlinf
├── htmltest/
│   └── test_css_cascade.html           # Full HTML CSS cascade assertions
├── layouttest/
│   └── test_layout.html                # Browser reflow verification
└── jstest/
    └── test_javascript.html            # Inline JS injection testing`} />

              <h2>🗑️ Deep Garbage Collection Validation</h2>
              <p>Memory integrity and deterministic collection is pivotal to ZepraScript and the Browser DOM bridging functionality. Memory assertions evaluate isolated boundaries continuously:</p>
              <ul>
                <li><code>gc_age_table_test.cpp</code> - Validating object longevity metrics in the Nursery.</li>
                <li><code>gc_barrier_test.cpp</code> - Multi-tier write barriers cross-generational bounds.</li>
                <li><code>gc_capacity_test.cpp</code> - Strict memory cap boundary checks to guarantee application RAM footprint thresholds.</li>
                <li><code>gc_card_table_test.cpp</code> - High-speed Card Table manipulation for large object heaps.</li>
                <li><code>gc_evacuation_test.cpp</code> - Live memory defragmentation correctness inside the Tenured space.</li>
                <li><code>gc_free_list_test.cpp</code> - Quick allocation pipeline tracking validation.</li>
                <li><code>gc_nursery_test.cpp</code> - Ephemeral object rapid garbage sweep logic testing.</li>
                <li><code>gc_object_header_test.cpp</code> - Verifying 64-bit word tagging and headers aren't mutating improperly.</li>
                <li><code>gc_pretenure_test.cpp</code> - Validating enormous object memory tracking mechanisms straight to tenured heap spaces.</li>
                <li><code>gc_root_set_test.cpp</code> - Testing the internal compiler AST, stack registers, global execution context objects root tracking.</li>
                <li><code>gc_scheduler_test.cpp</code> - Ensures garbage collection timing mechanics halt WebCore engines appropriately.</li>
                <li><code>gc_snapshot_test.cpp</code> - Validating Heap Dump mechanics utilized via Developer Tools Performance trackers.</li>
                <li><code>gc_tlab_test.cpp</code> - Thread-Local Allocation Buffers locking validations.</li>
                <li><code>gc_wb_buffer_test.cpp</code> - Concurrent generational store tracking logic.</li>
                <li><code>gc_weak_test.cpp</code> - Testing <code>WeakMap</code> / <code>WeakRef</code> zero-reference cleanup checks.</li>
              </ul>

              <hr />

              <h2>🦓 ZepraScript Engine Test Suite</h2>
              <p>ZepraScript maintains a fully modularized test suite encompassing <strong>exactly 72 tests</strong> focusing on standalone logic, compliance with Test262 standard ECMA validations, JIT correctness, Interpreter boundaries, WASM translation, and Core Web API bridging correctness.</p>

              <CodeBlock language="bash" code={`zeprabrowser/test/zeprascript/
├── ZepraScriptTestRunner.cpp           # Master ZepraScript Engine Wrapper Driver
├── CMakeLists.txt
├── unit/                               # Deep Internal C++ Assertions
│   ├── ast_tests.cpp                   # AST Pipeline Evaluation
│   ├── async_tests.cpp                 # Async / Await Event Loop Ticking
│   ├── browser_integration_tests.cpp   # WebCore Native Extension C++ Bridging
│   ├── builtin_tests.cpp               # Native Javascript Base Utilities C++ validation
│   ├── class_tests.cpp                 # JS Class and ES6 prototype tree building
│   ├── gc_concurrent_stress_test.cpp   # GC Thread Starving Engine Benchmarks
│   ├── gc_tests.cpp                    # Standalone Engine specific memory boundaries
│   ├── generator_tests.cpp             # JS State Machine yielding and execution
│   ├── jit_stress_test.cpp             # Extensive Just-In-Time Heat Testing Logic
│   ├── JITTests.cpp                    # Strict JIT Tier Execution Assertion Checks
│   ├── lexer_tests.cpp                 # Raw UTF-8 to Token Stream Parsing Checks
│   ├── parser_tests.cpp                # Heavy AST Evaluation Parsing Tests
│   ├── robustness_tests.cpp            # Engine failure crash protections
│   ├── runtime_tests.cpp               # Bytecode Virtual Machine Native Evaluation
│   ├── RuntimeTests.cpp                # Native Core Execution Evaluation Boundaries
│   ├── sandbox_tests.cpp               # Site-Isolation Threat Protection and Jailbreak testing
│   ├── stress_tests.cpp                # Memory and Compute Timeout Validation Checks
│   ├── url_tests.cpp                   # Native C++ Network Layer Routing Checks
│   ├── value_tests.cpp                 # JS Value NaN Tagging Boundaries inside Registers
│   ├── vm_stress_test.cpp              # Extreme Operations Pipeline Bottleneck Validations
│   ├── vm_tests.cpp                    # Raw Execution Pipeline Validations
│   ├── wasm_tests.cpp                  # Assembly parsing and runtime limits
│   ├── WASMTests.cpp                   # Native C++ Engine interaction to WASM Modules
│   ├── build_comprehensive_tests.cpp   # Integration with CLI tooling
│   └── zir_tests.cpp                   # Zepra Intermediate Representation (Bytecode) Parsing Check
├── spec/                               # ECMA Specification Tools
│   ├── EngineIntrospection.h
│   ├── SpecTestRunner.cpp
│   ├── SpecTestRunner.h
│   ├── Test262Harness.cpp
│   └── Test262Harness.h
├── test262/                            # Raw ECMA Code Compliance Scripts
│   ├── basic_compliance.js
│   └── extended_compliance.js
├── scripts/                            # Engine Standard Sanity Checking
│   ├── 01_variables.js
│   ├── 02_arithmetic.js
│   ├── 03_strings.js
│   ├── 04_control_flow.js
│   ├── 05_functions.js
│   ├── 06_objects.js
│   ├── 07_arrays.js
│   ├── 08_classes.js
│   ├── 09_error_handling.js
│   └── 10_operators.js
├── runtime/
│   ├── smart_ram_allocator_test.cpp
│   └── tab_lifecycle_test.cpp          # Browser Architecture Site Isolation Pipeline checks
├── js/                                 # Advanced Deep JS Verification
│   ├── api_audit.js
│   ├── async_test.js
│   ├── builtin_tests.js
│   ├── core_tests.js
│   ├── es6_tests.js
│   ├── full_compliance_test.js
│   ├── p1_api_test.js
│   └── simple_test.js
├── jit/
│   └── jit_correctness_test.cpp        # Confirm machine code execution is equivalent to bytecode results
├── interpreter/
│   └── interpreter_edge_cases_test.cpp # Ensure massive objects and call stacks do not break the C++ frames
├── integration/                        # Web API Validation Checks
│   ├── browser_vm_integration_test.cpp
│   ├── fetch_tests.cpp                 # Network bridging JS -> C++ -> OS checks
│   ├── indexeddb_tests.cpp             # Persistent File System Disk Sync validation
│   ├── js_execution_test.cpp
│   ├── module_tests.cpp                # Importing JS/TS inside native contexts
│   └── promise_tests.cpp               # Heavy native promise multi-threaded coordination
├── gc/
│   ├── gc_generational_test.cpp
│   ├── gc_stress_test.cpp
│   └── gc_tab_isolation_test.cpp       # Checks Tab Cross-Communication memory protections are absolute
├── browser_apis/
│   ├── fetch_test.cpp
│   └── secure_storage_test.cpp
├── benchmarks/                         # Heavy Node versus Zepra Script Engine Processing tests
│   ├── array_ops.js
│   └── fibonacci.js
└── wasm/
    └── wasm_execution_test.cpp         # High performance WASM assembly interaction module validations`} />

              <p><strong>Note:</strong> <code>14 directories, 72 files</code> strictly within the ZepraScript runtime module.</p>
              
              <hr />
              <p><strong>Last Updated:</strong> 2026-03-15 <br />
                <strong>Version:</strong> v0.01 Alpha <br />
                <strong>Maintainer:</strong> Swanaya</p>

            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
