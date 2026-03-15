import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Home, Blocks, Command } from 'lucide-react';

export default function SearchIntegrationDoc() {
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
                      <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-400 tracking-tight">Search Engine Hub</h1>
                      <p className="text-purple-400 mt-2 text-sm font-mono tracking-wide">Federated and local search integrations</p>
                  </div>
              </div>

              <div 
                className="prose prose-invert prose-purple min-w-full max-w-none prose-h2:border-b prose-h2:border-white/10 prose-h2:pb-2 prose-a:text-purple-400 hover:prose-a:text-purple-300 prose-pre:bg-[#12121a] prose-pre:border prose-pre:border-white/5 prose-pre:rounded-xl"
                dangerouslySetInnerHTML={{ __html: "\n\n\n\n\n<h1>KetiveeSearch Engine Integration</h1>\n<h2>Overview</h2>\n<p>The Zepra Browser now includes an integrated search engine that combines:\n- <strong>C++ Browser Engine</strong>: Handles UI, rendering, and user interactions\n- <strong>Node.js Search Backend</strong>: Provides search functionality, indexing, and suggestions</p>\n<h2>Architecture</h2>\n<pre><code>┌─────────────────┐    HTTP/JSON    ┌──────────────────┐\n│   Zepra Browser │ ◄─────────────► │ KetiveeSearch    │\n│   (C++/SDL2)    │                 │ Backend (Node.js)│\n└─────────────────┘                 └──────────────────┘\n         │                                    │\n         │                                    │\n    ┌────▼────┐                         ┌────▼────┐\n    │  UI     │                         │ Search  │\n    │  Rendering │                      │ Index   │\n    │  Events  │                         │ Scoring │\n    └─────────┘                         └─────────┘\n</code></pre>\n<h2>Features</h2>\n<h3>Search Engine Features</h3>\n<ul>\n<li><strong>Web Search</strong>: Full-text search across indexed content</li>\n<li><strong>Search Suggestions</strong>: Real-time query suggestions</li>\n<li><strong>Relevance Scoring</strong>: Intelligent result ranking</li>\n<li><strong>Content Indexing</strong>: Add new content to search index</li>\n<li><strong>Local Search</strong>: Fallback when backend is unavailable</li>\n</ul>\n<h3>Browser Integration</h3>\n<ul>\n<li><strong>Address Bar Search</strong>: Type queries directly in address bar</li>\n<li><strong>Search Shortcuts</strong>: Ctrl+L to focus search</li>\n<li><strong>Search History</strong>: Track and suggest previous searches</li>\n<li><strong>Bookmarks</strong>: Save and search through bookmarks</li>\n</ul>\n<h2>Setup Instructions</h2>\n<h3>1. Install Node.js Dependencies</h3>\n<pre><code class=\"language-bash\">cd ketiveeserchengin/backend\nnpm install\n</code></pre>\n<h3>2. Start the Search Backend</h3>\n<pre><code class=\"language-bash\">cd ketiveeserchengin/backend\nnpm start\n</code></pre>\n<p>The backend will run on <code>http://localhost:6329</code></p>\n<h3>3. Build and Run the Browser</h3>\n<pre><code class=\"language-bash\">cd build\ncmake --build . --config Debug\nbin/zepra.exe\n</code></pre>\n<h3>4. Quick Start (Windows)</h3>\n<p>Use the provided batch script:</p>\n<pre><code class=\"language-bash\">start_browser.bat\n</code></pre>\n<h2>API Endpoints</h2>\n<h3>Search API</h3>\n<ul>\n<li><strong>POST</strong> <code>/api/search</code> - Perform web search</li>\n<li><strong>POST</strong> <code>/api/search/suggestions</code> - Get search suggestions</li>\n<li><strong>POST</strong> <code>/api/search/index</code> - Index new content</li>\n<li><strong>GET</strong> <code>/api/search/health</code> - Health check</li>\n</ul>\n<h3>Config API</h3>\n<ul>\n<li><strong>GET</strong> <code>/api/config</code> - Get search engine configuration</li>\n<li><strong>PUT</strong> <code>/api/config</code> - Update configuration</li>\n</ul>\n<h2>Usage Examples</h2>\n<h3>Basic Search</h3>\n<pre><code class=\"language-cpp\">// In your C++ code\nzepra::KetiveeSearchEngine searchEngine;\nzepra::SearchQuery query(&quot;JavaScript tutorial&quot;);\nauto results = searchEngine.search(query);\n\nfor (const auto&amp; result : results) {\n    std::cout &lt;&lt; &quot;Title: &quot; &lt;&lt; result.title &lt;&lt; std::endl;\n    std::cout &lt;&lt; &quot;URL: &quot; &lt;&lt; result.url &lt;&lt; std::endl;\n    std::cout &lt;&lt; &quot;Description: &quot; &lt;&lt; result.description &lt;&lt; std::endl;\n}\n</code></pre>\n<h3>Search Suggestions</h3>\n<pre><code class=\"language-cpp\">auto suggestions = searchEngine.getSuggestions(&quot;react&quot;);\nfor (const auto&amp; suggestion : suggestions) {\n    std::cout &lt;&lt; &quot;Suggestion: &quot; &lt;&lt; suggestion &lt;&lt; std::endl;\n}\n</code></pre>\n<h3>Indexing Content</h3>\n<pre><code class=\"language-bash\">curl -X POST http://localhost:3001/api/search/index \\\n  -H &quot;Content-Type: application/json&quot; \\\n  -d '{\n    &quot;url&quot;: &quot;https://example.com/article&quot;,\n    &quot;title&quot;: &quot;Example Article&quot;,\n    &quot;content&quot;: &quot;Article content here...&quot;,\n    &quot;type&quot;: &quot;web&quot;\n  }'\n</code></pre>\n<h2>Demo Data</h2>\n<p>The search engine comes with demo data including:\n- JavaScript tutorials\n- React guides\n- Node.js backend tutorials\n- CSS Flexbox guides\n- Python data science content</p>\n<h2>Configuration</h2>\n<h3>Backend Configuration</h3>\n<p>Edit <code>ketiveeserchengin/backend/server.js</code>:</p>\n<pre><code class=\"language-javascript\">const PORT = process.env.PORT || 3001;\nconst FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:3000';\n</code></pre>\n<h3>Browser Configuration</h3>\n<p>Edit <code>include/common/constants.h</code>:</p>\n<pre><code class=\"language-cpp\">constexpr const char* KETIVEE_SEARCH_URL = &quot;http://localhost:6329&quot;;\nconstexpr int SEARCH_DELAY_MS = 300;\nconstexpr int MAX_SEARCH_RESULTS = 20;\n</code></pre>\n<h2>Development</h2>\n<h3>Adding New Search Features</h3>\n<ol>\n<li><strong>Backend</strong>: Add new methods to <code>searchService.js</code></li>\n<li><strong>API</strong>: Create new routes in <code>routes/search.js</code></li>\n<li><strong>Browser</strong>: Add corresponding methods to <code>KetiveeSearchEngine</code></li>\n</ol>\n<h3>Extending Search Index</h3>\n<pre><code class=\"language-javascript\">// In searchService.js\nasync addCustomData(data) {\n    const id = Date.now().toString();\n    this.searchIndex.set(id, { ...data, id });\n    return { id, indexed: true };\n}\n</code></pre>\n<h3>Custom Relevance Scoring</h3>\n<pre><code class=\"language-javascript\">// In searchService.js\ncalculateCustomRelevanceScore(item, searchTerms) {\n    let score = 0;\n    // Add your custom scoring logic here\n    return score;\n}\n</code></pre>\n<h2>Troubleshooting</h2>\n<h3>Backend Not Starting</h3>\n<ul>\n<li>Check if Node.js is installed: <code>node --version</code></li>\n<li>Install dependencies: <code>npm install</code></li>\n<li>Check port availability: <code>netstat -an | findstr :3001</code></li>\n</ul>\n<h3>Browser Can't Connect</h3>\n<ul>\n<li>Verify backend is running: <code>curl http://localhost:3001/health</code></li>\n<li>Check firewall settings</li>\n<li>Ensure CORS is configured correctly</li>\n</ul>\n<h3>Search Not Working</h3>\n<ul>\n<li>Check browser console for errors</li>\n<li>Verify network connectivity</li>\n<li>Test API directly: <code>curl -X POST http://localhost:3001/api/search -H \"Content-Type: application/json\" -d '{\"query\":\"test\"}'</code></li>\n</ul>\n<h2>Performance</h2>\n<h3>Optimization Tips</h3>\n<ul>\n<li>Use connection pooling for HTTP requests</li>\n<li>Implement caching for frequent searches</li>\n<li>Add pagination for large result sets</li>\n<li>Use async/await for non-blocking operations</li>\n</ul>\n<h3>Monitoring</h3>\n<ul>\n<li>Check search response times</li>\n<li>Monitor memory usage</li>\n<li>Track search query patterns</li>\n<li>Monitor backend health</li>\n</ul>\n<h2>Security</h2>\n<h3>Best Practices</h3>\n<ul>\n<li>Validate all input data</li>\n<li>Use HTTPS in production</li>\n<li>Implement rate limiting</li>\n<li>Sanitize search queries</li>\n<li>Add authentication for admin features</li>\n</ul>\n<h2>Future Enhancements</h2>\n<h3>Planned Features</h3>\n<ul>\n<li>[ ] Voice search integration</li>\n<li>[ ] Image search capabilities</li>\n<li>[ ] Advanced filtering options</li>\n<li>[ ] Search analytics dashboard</li>\n<li>[ ] Multi-language support</li>\n<li>[ ] Search result caching</li>\n<li>[ ] Personalized search results</li>\n</ul>\n<h3>Contributing</h3>\n<ol>\n<li>Fork the repository</li>\n<li>Create a feature branch</li>\n<li>Implement your changes</li>\n<li>Add tests</li>\n<li>Submit a pull request</li>\n</ol>\n<h2>License</h2>\n<p>This search engine integration is part of the Zepra Browser project and follows the same licensing terms. </p>\n\n        \n                " }}
              />
          </div>
        </main>
      </div>
    </div>
  );
}
