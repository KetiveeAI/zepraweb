import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Home, SearchCode, BookOpen, Layers } from 'lucide-react';

export default function DeveloperToolsDoc() {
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
                <Link href="/docs/architecture" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6">Architecture</Link>
                <Link href="/docs/filetree" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6">Complete File Tree</Link>
                <Link href="/docs/developer-tools" className="flex items-center gap-3 px-3 py-2 text-sm text-emerald-400 bg-emerald-500/10 rounded-lg transition-all border-l-2 border-emerald-500 pl-6">Developer Tools</Link>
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
                      <SearchCode className="w-10 h-10 text-emerald-400" />
                  </div>
                  <div>
                      <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-400 tracking-tight">Advanced Developer Tools</h1>
                      <p className="text-emerald-400 mt-2 text-sm font-mono tracking-wide">Developer Documentation</p>
                  </div>
              </div>

              <div className="prose prose-invert prose-emerald min-w-full max-w-none prose-h2:border-b prose-h2:border-white/10 prose-h2:pb-2 prose-h3:text-emerald-400 prose-a:text-emerald-400 hover:prose-a:text-emerald-300 prose-pre:bg-[#12121a] prose-pre:border prose-pre:border-white/5 prose-pre:rounded-xl">

                  <h2>Overview</h2>
                  <p>The Zepra Browser includes comprehensive developer tools integrated natively into the Zepra shell interface. This advanced system provides full debugging, profiling, and development capabilities tailored for our custom engine stack.</p>
                  
                  <h2>🚀 Key Features</h2>
                  <h3>Core Developer Tools</h3>
                  <ul>
                      <li><strong>Console Panel</strong>: Advanced ZepraScript console with filtering and history</li>
                      <li><strong>Elements Panel</strong>: WebCore DOM inspector with real-time UI/layout editing via NXRender</li>
                      <li><strong>Network Panel</strong>: NxHTTP request/response monitoring and analysis</li>
                      <li><strong>Performance Panel</strong>: Engine profiling and specific pipeline metrics</li>
                      <li><strong>Sources Panel</strong>: ZepraScript debugging with direct bytecode inspection</li>
                      <li><strong>Application Panel</strong>: Local storage, cache, and IPC state inspection</li>
                      <li><strong>Security Panel</strong>: Certificate (NxCrypto) and permission management</li>
                  </ul>

                  <h3>Advanced Browser Engine Layer</h3>
                  <ul>
                      <li><strong>Zepra Engine Integration</strong>: Full integration with Zepra UI shell and platform abstractions</li>
                      <li><strong>ZepraScript Engine</strong>: Custom lightweight engine replacing V8 for low memory footprints</li>
                      <li><strong>WebCore Features</strong>: Custom rendering pipeline utilizing GPU via NXRender natively</li>
                      <li><strong>Security Features</strong>: HTTPS enforcement, IPC Sandboxing, process isolation model</li>
                  </ul>

                  <h2>🔧 Developer Tools Architecture</h2>
                  <h3>Components</h3>

                  <h4>1. DeveloperTools Class</h4>
<pre><code className="language-cpp">{`class DeveloperTools {
    // Console management
    void log(const String& message, ConsoleLevel level);
    void clearConsole();
    std::vector<ConsoleMessage> getConsoleMessages();

    // Network (NxHTTP) monitoring
    void logNetworkRequest(const NetworkRequest& request);
    void logNetworkResponse(const NetworkResponse& response);

    // DOM (WebCore) inspection
    void setDOMTree(std::shared_ptr<DOMNode> root);
    std::shared_ptr<DOMNode> getNodeById(int nodeId);

    // ZepraScript execution
    String executeZepraScript(const String& script);
    void executeZepraScriptAsync(const String& script);

    // Engine Performance monitoring
    void startPerformanceMonitoring();
    PerformanceMetrics getPerformanceMetrics();
};`}</code></pre>

                  <h4>2. DevToolsManager Class</h4>
<pre><code className="language-cpp">{`class DevToolsManager {
    std::shared_ptr<DeveloperTools> createTools();
    void destroyTools(std::shared_ptr<DeveloperTools> tools);
    void startGlobalPerformanceMonitoring();
};`}</code></pre>

                  <h4>3. DevToolsUI Class</h4>
<pre><code className="language-cpp">{`class DevToolsUI {
    // Panel management
    void showPanel(DevToolsPanel panel);
    void setCurrentPanel(DevToolsPanel panel);

    // Elements panel
    void updateDOMTree();
    void highlightElement(int nodeId);

    // Network panel
    void updateNetworkLog();
    void exportNetworkLog(const String& filePath);

    // Performance panel
    void startPerformanceRecording();
    void exportPerformanceData(const String& filePath);
};`}</code></pre>

                  <h2>🌐 Zepra Engine Features</h2>
                  <h3>Configuration</h3>
<pre><code className="language-cpp">{`struct ZepraConfig {
    bool enableZepraScript = true;
    bool enableNxGfx = true;
    bool enableNxAudio = true;
    bool enableExtensions = true;
    bool enableDevTools = true;
    String userAgent = "Zepra Browser/3.0 (NeolyxOS)";
    int maxMemoryUsage = 512; // MB (Aggressive Optimization)
    int maxConcurrentRequests = 20;
    bool enableCaching = true;
};`}</code></pre>

                  <h3>Advanced Integration</h3>
<pre><code className="language-cpp">{`// Initialize Zepra engine
zepra::ZepraEngine engine;
zepra::ZepraConfig config;

config.enableZepraScript = true;
config.enableNxGfx = true;
config.enableDevTools = true;
config.maxMemoryUsage = 256; 

if (engine.initialize(config)) {
    // Integrate developer tools
    engine.setDeveloperTools(devTools);
    engine.enableDeveloperTools(true);
    engine.enableNetworkMonitoring(true);

    // Set up event handlers
    engine.setEventHandler([](const zepra::BrowserEvent& event) {
        std::cout << "Zepra Event: " << event.url << std::endl;
    });

    // Create and load page
    engine.createWindow();
    engine.loadHTML("<html><body><h1>Welcome to Zepra</h1></body></html>");

    // Execute ZepraScript
    String result = engine.executeScript("document.title");
}`}</code></pre>

                  <h2>🔒 Security Features & Policies</h2>
<pre><code className="language-cpp">{`// Set IPC Sandbox policy
engine.setSandboxPolicy("strict");

// Request sandbox permissions securely
engine.requestPermission("gpu_access", "https://example.com");

// Grant/deny permissions at OS level
engine.grantPermission("storage_api", "https://example.com");
engine.denyPermission("microphone_api", "https://example.com");`}</code></pre>

                  <h2>📊 Performance Monitoring</h2>
                  <h3>Metrics Collection</h3>
<pre><code className="language-cpp">{`struct PerformanceMetrics {
    double nxRenderLayoutTime;
    double nxRenderPaintTime;
    double zepraScriptParseTime;
    double zepraScriptExecutionTime;
    int totalBytes;
    int totalRequests;
    double averageResponseTime;
    size_t memoryAllocatedByVM;
};`}</code></pre>

                  <h2>🎯 Keyboard Shortcuts</h2>
                  <ul>
                      <li><code>F12</code> - Toggle Developer Tools</li>
                      <li><code>Ctrl+Shift+I</code> - Open Inspector</li>
                      <li><code>Ctrl+Shift+J</code> - Open Console</li>
                      <li><code>Ctrl+Shift+C</code> - Inspect Element</li>
                      <li><code>Ctrl+Shift+N</code> - Open Network Panel</li>
                      <li><code>Ctrl+Shift+P</code> - Open Performance Panel</li>
                      <li><code>Ctrl+R</code> - Reload page</li>
                  </ul>
                  
              </div>
          </div>
        </main>
      </div>
    </div>
  );
}
