import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Home, Cpu, Layers, BookOpen, Search, Command } from 'lucide-react';

export default function SystemDoc() {
  return (
    <div className="min-h-screen bg-bg-primary text-gray-300 antialiased selection:bg-emerald-500/30 selection:text-emerald-200">
      {/* Background Elements */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[url('/resources/web/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] opacity-20"></div>
        <div className="absolute top-0 right-1/4 w-[50rem] h-[50rem] bg-blue-500/10 rounded-full blur-[120px] mix-blend-screen pointer-events-none animate-pulse-slow"></div>
        <div className="absolute bottom-0 left-1/4 w-[40rem] h-[40rem] bg-indigo-500/10 rounded-full blur-[100px] mix-blend-screen pointer-events-none"></div>
      </div>

      {/* Main Content Layout */}
      <div className="relative z-10 flex w-full">
        {/* Navigation Sidebar */}
        <aside className="fixed left-0 top-0 w-72 h-screen bg-[#0a0a0f]/90 backdrop-blur-xl border-r border-white/5 z-50 overflow-y-auto hidden md:block">
          <div className="p-6 border-b border-white/5">
            <Link href="/" className="flex items-center gap-3 w-full hover:opacity-80 transition-opacity">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-blue-500 flex items-center justify-center shadow-lg shadow-blue-500/20">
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
                <Link href="/docs/system" className="flex items-center gap-3 px-3 py-2 text-sm text-blue-400 bg-blue-500/10 rounded-lg transition-all border-l-2 border-blue-500">
                  <Command className="w-4 h-4" /> System Core Policies
                </Link>
              </div>
            </div>
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-500 px-3">Core & Architecture</span>
              <div className="mt-2 space-y-1">
                <Link href="/docs/architecture" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6">System Architecture</Link>
                <Link href="/docs/zepra-core-readme" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6">Core README</Link>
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
                  <div className="w-20 h-20 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-center shrink-0 shadow-lg shadow-blue-500/10">
                      <Command className="w-10 h-10 text-blue-400" />
                  </div>
                  <div>
                      <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-400 tracking-tight">System</h1>
                      <p className="text-blue-400 mt-2 text-sm font-mono tracking-wide">AI Coding & Codebase Governance Standards</p>
                  </div>
              </div>

              <div className="prose prose-invert prose-blue min-w-full max-w-none prose-h2:border-b prose-h2:border-white/10 prose-h2:pb-2 prose-h3:text-blue-400 prose-a:text-blue-400 hover:prose-a:text-blue-300 prose-pre:bg-[#12121a] prose-pre:border prose-pre:border-white/5 prose-pre:rounded-xl">

                <p><strong>Version:</strong> 1.0<br />
                <strong>Audience:</strong> AI Models Contributing to Codebase (RipkaAI, ParthAI, AAdi, etc.)<br />
                <strong>Maintainer:</strong> Swanaya Gupta (Project Owner / OS Researcher)</p>
                <hr />
                
                <h2>🎯 1. Purpose of This Guide</h2>
                <p>This document defines strict rules and workflows for <strong>AI models modifying, generating, or maintaining ZepraBrowser’s source code</strong>.</p>
                <p>It ensures that:</p>
                <ul>
                  <li>AI-generated code <strong>never breaks architecture</strong></li>
                  <li>AI patches remain <strong>consistent with project design</strong></li>
                  <li>AI models keep the browser <strong>stable, modular, and performant</strong></li>
                  <li>No accidental rewrite, duplication, or structural corruption occurs</li>
                  <li>Code contributions stay <strong>professional, minimal, and industry-standard</strong></li>
                </ul>
                <p>This guide is required for all automated agents in the Ketivee ecosystem.</p>
                
                <h2>🧩 2. ZepraBrowser Core Principles (AI MUST Follow)</h2>
                <h3>✔️ Modularity</h3>
                <p>Every feature must be inside its correct subsystem:</p>
                <ul>
                  <li><strong>ZebraScript</strong> → JavaScript Engine</li>
                  <li><strong>WebCore</strong> → Rendering, DOM, CSS, Layout</li>
                  <li><strong>ZepraEngine</strong> → Window/Tab/UI integration</li>
                  <li><strong>Networking</strong> → HTTP, WebSockets</li>
                  <li><strong>Storage</strong> → LocalStorage, IDB, Cache</li>
                  <li><strong>Platform</strong> → OS-specific wrappers</li>
                  <li><strong>Sandbox</strong> → Process isolation</li>
                  <li><strong>AI Engine</strong> → AI integrations only</li>
                  <li><strong>Search Engine</strong> → Query routing logic</li>
                </ul>
                <p><strong>AI must NOT mix responsibilities.</strong></p>
                
                <h3>✔️ Backward Compatibility</h3>
                <p>AI-generated changes must never:</p>
                <ul>
                  <li>Break existing public headers</li>
                  <li>Rename core classes without explicit instruction</li>
                  <li>Remove or alter subsystem boundaries</li>
                  <li>Change CMake targets unless approved</li>
                </ul>
                
                <h3>✔️ Minimalism</h3>
                <p>AI code must be:</p>
                <ul>
                  <li>Short</li>
                  <li>Clean</li>
                  <li>No unnecessary comments</li>
                  <li>No repeating logic</li>
                  <li>No unused variables</li>
                  <li>No dead code</li>
                </ul>
                <p>This keeps file size and readability high.</p>
                
                <h2>🚫 3. Actions AI is NOT allowed to perform</h2>
                <p>AI <strong>must NOT</strong>:</p>
                <ul>
                  <li>Modify <code>source/zepraScript/</code> without explicit instruction</li>
                  <li>Change folder structure</li>
                  <li>Edit LICENSE</li>
                  <li>Remove or rewrite WebCore foundational components</li>
                  <li>Auto-format large parts of the codebase</li>
                  <li>Mix UI code with engine code</li>
                  <li>Generate non-standard naming conventions</li>
                  <li>Introduce external dependencies not listed by the user</li>
                </ul>
                <p>If unsure → AI must ask.</p>
                
                <h2>🔄 4. Allowed AI Operations</h2>
                <p>AI is allowed to:</p>
                <h3>✔️ Add new files inside correct module</h3>
<pre><code className="language-text">source/webCore/layout/flow_layout.cpp</code></pre>
                <h3>✔️ Fix bugs with minimal code changes</h3>
                <p>Only modify the exact lines needed.</p>
                <h3>✔️ Implement missing functions using existing architecture</h3>
                <h3>✔️ Generate new modules when instructed</h3>
                <p>AI must follow directory structure perfectly.</p>
                <h3>✔️ Refactor code only in <strong>small, isolated units</strong></h3>
                
                <h2>🧠 5. AI Understanding of File Responsibilities</h2>
                <ul>
                  <li><strong><code>src/</code></strong> - Browser application logic (UI, search bar, panels, etc.)</li>
                  <li><strong><code>source/webCore/</code></strong> - HTML → DOM → CSS → Layout → Rendering pipeline</li>
                  <li><strong><code>source/zepraScript/</code></strong> - Full JavaScript VM (AI should not touch unless Swanaya explicitly tells)</li>
                  <li><strong><code>source/networking/</code></strong> - HTTP, DNS, TLS, caching</li>
                  <li><strong><code>source/platform/</code></strong> - Windowing, OS events, clipboard, notifications</li>
                  <li><strong><code>source/aiEngine/</code></strong> - AI logic, page analysis, smart actions, Gemini, Parth, Ripka integrations</li>
                  <li><strong><code>source/devtools/</code></strong> - Inspector UI and mechanics</li>
                </ul>
                
                <h2>🚀 6. AI Change Workflow (AI MUST Follow)</h2>
                <p>Here is the procedural flow an AI must follow before modifying code:</p>
                
                <h3>Step 1 — Understand Developer Intent</h3>
                <p>AI must not assume requirements. If user message is unclear → AI asks clarifying questions.</p>
                
                <h3>Step 2 — Identify Correct Module</h3>
                <p>AI must locate the appropriate subsystem.</p>
                <p>Example: If user asks to modify request headers → go to <code>source/networking/http_request.cpp</code>.</p>
                <p>If user asks to add flexbox stretching → go to <code>source/webCore/layout/flex_layout.cpp</code>.</p>
                
                <h3>Step 3 — Verify No Architectural Violations</h3>
                <p>AI must cross-check changes with modularity rules, privacy rules, platform separation, and dependencies.</p>
                <p>If a change violates these, AI must warn and ask for approval.</p>
                
                <h3>Step 4 — Generate Minimal Patch</h3>
                <p>AI produces only the changed code blocks, not the entire file, no comments like “add this”, no explanations inside code, no unrelated modifications.</p>
<pre><code className="language-cpp">// Correct minimal patch
node-&gt;setDirty(true);
layout_tree-&gt;update(node);</code></pre>

                <h3>Step 5 — Reconfirm Compatibility</h3>
                <p>AI must ensure no breakage of existing APIs, code builds under C++20, no undefined symbols, correct CMake target remains valid.</p>
                
                <h3>Step 6 — Provide Test Instructions</h3>
                <p>AI must generate tests or usage notes if needed:</p>
<pre><code className="language-text">Run: ./build/bin/ZepraBrowser --test-layout</code></pre>

                <h2>🧪 7. AI Testing Requirements</h2>
                <p>AI-generated code must pass:</p>
                <ul>
                  <li><strong>Unit tests</strong>: Located in <code>tests/unit/</code></li>
                  <li><strong>Integration tests</strong>: Located in <code>tests/integration/</code></li>
                  <li><strong>Web Platform Tests</strong>: Located in <code>tests/web_platform/</code></li>
                  <li><strong>Static Analysis</strong>: AI must ensure no uninitialized values, no memory leaks, no undefined behavior.</li>
                </ul>
                
                <h2>🔐 8. AI Safety & Privacy Rules (Mandatory)</h2>
                <p>AI must not log user data, send browser content to external servers, introduce analytics/tracking, or store personal information.</p>
                <p>Any external AI usage (Gemini, OpenAI) must pass through <code>source/privacy/</code></p>
                
                <h2>🌐 9. Multi-Model AI Interaction Rules</h2>
                <p>AI engines must cooperate, not conflict:</p>
                <ul>
                  <li>Parth AI handles real-time tasks</li>
                  <li>RipkaAI handles heavy computation, coding, architecture</li>
                  <li>AAdi handles image-gen and multimodal assets</li>
                  <li>Browser AI Engine coordinates all of them</li>
                  <li>External models are *optional* and must be sandboxed</li>
                </ul>
                
                <h2>🏗️ 10. Code Style (AI MUST Follow)</h2>
                <ul>
                  <li><strong>Indentation:</strong> 4 spaces</li>
                  <li><strong>No trailing spaces</strong></li>
                  <li><strong>Naming:</strong> <code>CamelCase</code> for classes, <code>snake_case</code> for functions</li>
                  <li><strong>Headers:</strong> no unnecessary includes</li>
                  <li><strong>Comments:</strong> No comments unless defining architecture (rare)</li>
                  <li><strong>Logging:</strong> No logging unless user instructs to add diagnostics</li>
                </ul>
                
                <h2>🛑 11. What To Do If AI Encounters Conflicts</h2>
                <p>If AI cannot validate a safe patch, AI must say:</p>
<pre><code className="language-text">This change may break the architecture.  
Please confirm or provide additional context.</code></pre>

                <h2>⭐ 12. Golden Rule for AI in ZepraBrowser</h2>
                <blockquote className="border-l-4 border-blue-500 pl-4 py-2 italic font-semibold text-lg bg-blue-500/10 rounded-r-lg">
                  Never rewrite. Always extend.<br/>
                  Never assume. Always confirm.<br/>
                  Never break architecture. Always respect modularity.
                </blockquote>

                <h2>📘 13. Suggested AI Behavior Examples</h2>
                <p><strong>When user says:</strong> <em>“Add CSS variable support.”</em><br/>
                AI must confirm scope, only modify CSS parser, computed style, DOM style.</p>
                <p><strong>When user says:</strong> <em>“Fix JS event bubbling.”</em><br/>
                AI must patch WebCore DOM event system, NOT touch JavaScript engine.</p>
                <p><strong>When user says:</strong> <em>“Add new search engine provider.”</em><br/>
                AI must update searchEngine module, update JSON configs, Not touch UI unless instructed.</p>

                <h2>🧬 14. Final AI Self-Test Checklist</h2>
                <p>Before ANY AI outputs code, it must ask itself:</p>
                <ul>
                  <li>✔ Am I modifying the correct subsystem?</li>
                  <li>✔ Am I respecting existing architecture?</li>
                  <li>✔ Is this the minimal patch?</li>
                  <li>✔ Did user explicitly request this?</li>
                  <li>✔ Will this break backward compatibility?</li>
                  <li>✔ Am I following Swanaya’s coding rules?</li>
                </ul>
                
                <hr />
                <p><strong>End of Guide:</strong> Use this document as the constitution for all AI modifications in ZepraBrowser.</p>

              </div>
          </div>
        </main>
      </div>

    </div>
  );
}
