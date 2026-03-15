import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Home, BookOpen, Layers, ChevronRight, Settings, Terminal } from 'lucide-react';
import { CodeBlock } from '@/components/CodeBlock';

export default function DevToolsDoc() {
  return (
    <div className="min-h-screen bg-bg-primary text-gray-300 antialiased selection:bg-emerald-500/30 selection:text-emerald-200">
      {/* Background Elements */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[url('/resources/web/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] opacity-20"></div>
        <div className="absolute top-0 left-1/4 w-[50rem] h-[50rem] bg-emerald-500/10 rounded-full blur-[120px] mix-blend-screen pointer-events-none animate-pulse-slow"></div>
        <div className="absolute bottom-0 right-1/4 w-[40rem] h-[40rem] bg-blue-500/10 rounded-full blur-[100px] mix-blend-screen pointer-events-none"></div>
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
                <Link href="/docs/devtools" className="flex items-center gap-3 px-3 py-2 text-sm text-emerald-400 bg-emerald-500/10 rounded-lg transition-all border-l-2 border-emerald-500 pl-6">Developer Tools</Link>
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
                <Terminal className="w-10 h-10 text-emerald-400" />
              </div>
              <div>
                <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-400 tracking-tight">Developer Tools</h1>
                <p className="text-emerald-400 mt-2 text-sm font-mono tracking-wide">Developer Tools Architecture</p>
              </div>
            </div>

            <div className="prose prose-invert prose-emerald max-w-none prose-h2:border-b prose-h2:border-white/10 prose-h2:pb-2 prose-h3:text-emerald-400 prose-a:text-emerald-400 hover:prose-a:text-emerald-300 prose-pre:bg-[#12121a] prose-pre:border prose-pre:border-white/5 prose-pre:rounded-xl">

              <h1>Zepra Browser Advanced Developer Tools</h1>
              <h2>Overview</h2>
              <p>The Zepra Browser now includes comprehensive developer tools similar to Chrome DevTools, Firefox Developer Tools, and Safari Web Inspector. This advanced system provides full debugging, profiling, and development capabilities with Node.js integration.</p>
              
              <h2>🚀 Key Features</h2>
              <h3>Core Developer Tools</h3>
              <ul>
                <li><strong>Console Panel</strong>: Advanced JavaScript console with filtering and history</li>
                <li><strong>Elements Panel</strong>: DOM inspector with real-time editing</li>
                <li><strong>Network Panel</strong>: Request/response monitoring and analysis</li>
                <li><strong>Performance Panel</strong>: Profiling and performance metrics</li>
                <li><strong>Sources Panel</strong>: JavaScript debugging with breakpoints</li>
                <li><strong>Application Panel</strong>: Storage, cache, and service worker inspection</li>
                <li><strong>Security Panel</strong>: Certificate and permission management</li>
                <li><strong>Node.js Panel</strong>: Server-side JavaScript execution and module management</li>
              </ul>
              
              <h3>Advanced Browser Engine</h3>
              <ul>
                <li><strong>WebKit Integration</strong>: Full WebKit engine with modern web standards</li>
                <li><strong>JavaScript Engine</strong>: ES2022 support with async/await and modules</li>
                <li><strong>Web APIs</strong>: WebGL, WebAudio, WebRTC, Service Workers</li>
                <li><strong>Security Features</strong>: HTTPS enforcement, CSP, XSS protection</li>
                <li><strong>Performance Optimization</strong>: Memory management, caching, compression</li>
                <li><strong>Accessibility</strong>: Screen reader support, high contrast, keyboard navigation</li>
              </ul>

              <h2>🔧 Developer Tools Architecture</h2>
              <h3>Components</h3>
              <h4>1. DeveloperTools Class</h4>
              <CodeBlock language="cpp" code={`class DeveloperTools {
    // Console management
    void log(const String& message, ConsoleLevel level);
    void clearConsole();
    std::vector<ConsoleMessage> getConsoleMessages();

    // Network monitoring
    void logNetworkRequest(const NetworkRequest& request);
    void logNetworkResponse(const NetworkResponse& response);

    // DOM inspection
    void setDOMTree(std::shared_ptr<DOMNode> root);
    std::shared_ptr<DOMNode> getNodeById(int nodeId);

    // JavaScript execution
    String executeJavaScript(const String& script);
    void executeJavaScriptAsync(const String& script);

    // Performance monitoring
    void startPerformanceMonitoring();
    PerformanceMetrics getPerformanceMetrics();

    // Node.js integration
    void enableNodeIntegration(bool enabled);
    String executeNodeScript(const String& script);
};`} />

              <h4>2. DevToolsManager Class</h4>
              <CodeBlock language="cpp" code={`class DevToolsManager {
    std::shared_ptr<DeveloperTools> createTools();
    void destroyTools(std::shared_ptr<DeveloperTools> tools);
    void setGlobalNodeIntegration(bool enabled);
    void startGlobalPerformanceMonitoring();
};`} />

              <h4>3. DevToolsUI Class</h4>
              <CodeBlock language="cpp" code={`class DevToolsUI {
    // Panel management
    void showPanel(DevToolsPanel panel);
    void setCurrentPanel(DevToolsPanel panel);

    // Console panel
    void updateConsole();
    void executeConsoleCommand(const String& command);

    // Elements panel
    void updateDOMTree();
    void highlightElement(int nodeId);

    // Network panel
    void updateNetworkLog();
    void exportNetworkLog(const String& filePath);

    // Performance panel
    void startPerformanceRecording();
    void exportPerformanceData(const String& filePath);

    // Node.js panel
    void updateNodeModules();
    void executeNodeScript(const String& script);
    void installNodePackage(const String& packageName);
};`} />

              <h2>🌐 WebKit Engine Features</h2>
              <h3>Configuration</h3>
              <CodeBlock language="cpp" code={`struct WebKitConfig {
    bool enableJavaScript = true;
    bool enableWebGL = true;
    bool enableWebAudio = true;
    bool enableWebRTC = true;
    bool enableServiceWorkers = true;
    bool enableNotifications = true;
    bool enableGeolocation = true;
    bool enableDevTools = true;
    bool enableNodeIntegration = true;
    String userAgent = "Zepra Browser/3.0";
    int maxMemoryUsage = 1024; // MB
    int maxConcurrentRequests = 20;
    bool enableCaching = true;
    bool enableCompression = true;
};`} />

              <h3>Advanced Features</h3>
              <ul>
                <li><strong>Security</strong>: HTTPS enforcement, content security policy, XSS auditor</li>
                <li><strong>Performance</strong>: Memory management, garbage collection, caching</li>
                <li><strong>Accessibility</strong>: Screen reader support, keyboard navigation</li>
                <li><strong>Media</strong>: Camera/microphone access, WebRTC, WebAudio</li>
                <li><strong>Storage</strong>: LocalStorage, SessionStorage, IndexedDB, Cache API</li>
                <li><strong>Network</strong>: HTTP/2, compression, custom headers, proxy support</li>
              </ul>

              <h2>🟢 Node.js Integration</h2>
              <h3>Backend API Routes</h3>
              <h4>JavaScript Execution</h4>
              <CodeBlock language="javascript" code={`POST /api/devtools/execute
{
    "script": "console.log('Hello from Node.js'); return 'result';",
    "modulesPath": "./node_modules",
    "contextId": "main"
}`} />

              <h4>Node.js Script Execution</h4>
              <CodeBlock language="javascript" code={`POST /api/devtools/node/execute
{
    "script": "const fs = require('fs'); return fs.readdirSync('.');",
    "modulesPath": "./node_modules",
    "requireModules": [
        {"name": "fs", "path": "fs"},
        {"name": "path", "path": "path"}
    ]
}`} />

              <h4>Module Management</h4>
              <CodeBlock language="javascript" code={`GET /api/devtools/modules
POST /api/devtools/modules/install
{
    "packageName": "express",
    "version": "4.18.2",
    "modulesPath": "./node_modules"
}`} />

              <h4>Performance Monitoring</h4>
              <CodeBlock language="javascript" code={`POST /api/devtools/performance/start
POST /api/devtools/performance/stop`} />

              <h3>C++ Integration</h3>
              <CodeBlock language="cpp" code={`// Enable Node.js integration
webKitEngine.enableNodeIntegration(true);
webKitEngine.setNodeModulesPath("./node_modules");

// Execute Node.js script
String result = webKitEngine.executeNodeScript(
    "const fs = require('fs'); "
    "return fs.readdirSync('.').join(', ');"
);`} />

              <h2>🎨 Developer Tools UI</h2>
              <h3>Panel Types</h3>
              <CodeBlock language="cpp" code={`enum class DevToolsPanel {
    CONSOLE,      // JavaScript console
    ELEMENTS,     // DOM inspector
    NETWORK,      // Network monitoring
    PERFORMANCE,  // Performance profiling
    SOURCES,      // JavaScript debugging
    APPLICATION,  // Storage and cache
    SECURITY,     // Security information
    NODE_JS,      // Node.js integration
    SETTINGS      // DevTools configuration
};`} />

              <h3>Console Features</h3>
              <ul>
                <li><strong>Message Filtering</strong>: By level (log, info, warn, error, debug)</li>
                <li><strong>Source Filtering</strong>: Filter by file or domain</li>
                <li><strong>Search</strong>: Text search in console messages</li>
                <li><strong>History</strong>: Command history with up/down navigation</li>
                <li><strong>Auto-completion</strong>: JavaScript expression completion</li>
              </ul>

              <h3>Network Features</h3>
              <ul>
                <li><strong>Request Monitoring</strong>: All HTTP/HTTPS requests</li>
                <li><strong>Response Analysis</strong>: Status codes, headers, timing</li>
                <li><strong>Filtering</strong>: By type (XHR, JS, CSS, images, etc.)</li>
                <li><strong>Export</strong>: HAR format export</li>
                <li><strong>Timeline</strong>: Request timing visualization</li>
              </ul>

              <h3>Performance Features</h3>
              <ul>
                <li><strong>CPU Profiling</strong>: JavaScript execution profiling</li>
                <li><strong>Memory Profiling</strong>: Memory usage and leaks</li>
                <li><strong>Network Profiling</strong>: Request timing and bandwidth</li>
                <li><strong>Rendering Profiling</strong>: Paint and layout timing</li>
                <li><strong>Export</strong>: Performance data export</li>
              </ul>

              <h2>🔒 Security Features</h2>
              <h3>Security Policies</h3>
              <CodeBlock language="cpp" code={`// Set strict security policy
webKitEngine.setSecurityPolicy("strict");

// Request permissions
webKitEngine.requestPermission("geolocation", "https://example.com");
webKitEngine.requestPermission("notifications", "https://example.com");

// Grant/deny permissions
webKitEngine.grantPermission("camera", "https://example.com");
webKitEngine.denyPermission("microphone", "https://example.com");`} />

              <h3>Security Information</h3>
              <ul>
                <li><strong>Certificate Inspection</strong>: SSL/TLS certificate details</li>
                <li><strong>Permission Management</strong>: Site permission controls</li>
                <li><strong>Content Security Policy</strong>: CSP violation reporting</li>
                <li><strong>Mixed Content</strong>: Insecure content blocking</li>
                <li><strong>Cross-Origin</strong>: CORS policy enforcement</li>
              </ul>

              <h2>📊 Performance Monitoring</h2>
              <h3>Metrics Collection</h3>
              <CodeBlock language="cpp" code={`struct PerformanceMetrics {
    double domContentLoaded;
    double loadComplete;
    double firstPaint;
    double firstContentfulPaint;
    double largestContentfulPaint;
    double cumulativeLayoutShift;
    double firstInputDelay;
    int totalBytes;
    int totalRequests;
    double averageResponseTime;
};`} />

              <h3>Monitoring Features</h3>
              <ul>
                <li><strong>Real-time Metrics</strong>: Live performance data</li>
                <li><strong>Historical Data</strong>: Performance trends over time</li>
                <li><strong>Threshold Alerts</strong>: Performance degradation warnings</li>
                <li><strong>Export Reports</strong>: Performance analysis reports</li>
                <li><strong>Comparison</strong>: Performance comparison between versions</li>
              </ul>

              <h2>🎯 Usage Examples</h2>
              <h3>Basic Developer Tools Setup</h3>
              <CodeBlock language="cpp" code={`#include "engine/dev_tools.h"
#include "ui/dev_tools_ui.h"

// Initialize developer tools
zepra::DevToolsManager devToolsManager;
auto devTools = devToolsManager.createTools();

// Configure tools
devTools->enableNodeIntegration(true);
devTools->enableNetworkMonitoring(true);
devTools->startPerformanceMonitoring();

// Set up callbacks
devTools->setConsoleCallback([](const zepra::ConsoleMessage& msg) {
    std::cout << "Console: " << msg.message << std::endl;
});

devTools->setPerformanceCallback([](const zepra::PerformanceMetrics& metrics) {
    std::cout << "Performance: " << metrics.totalRequests << " requests" << std::endl;
});`} />

              <h3>WebKit Engine with Developer Tools</h3>
              <CodeBlock language="cpp" code={`#include "engine/webkit_engine.h"

// Initialize WebKit engine
zepra::WebKitEngine webKitEngine;
zepra::WebKitConfig config;

config.enableJavaScript = true;
config.enableWebGL = true;
config.enableDevTools = true;
config.enableNodeIntegration = true;
config.userAgent = "Zepra Browser/3.0";

if (webKitEngine.initialize(config)) {
    // Integrate developer tools
    webKitEngine.setDeveloperTools(devTools);
    webKitEngine.enableDeveloperTools(true);
    webKitEngine.enableNetworkMonitoring(true);

    // Set up event handlers
    webKitEngine.setEventHandler([](const zepra::WebKitEvent& event) {
        std::cout << "WebKit Event: " << event.url << std::endl;
    });

    // Create and load page
    webKitEngine.createPage();
    webKitEngine.loadHTML("<html><body><h1>Hello World</h1></body></html>");

    // Execute JavaScript
    String result = webKitEngine.executeJavaScript("document.title");

    // Open developer tools
    webKitEngine.openDeveloperTools();
}`} />

              <h3>Developer Tools UI</h3>
              <CodeBlock language="cpp" code={`#include "ui/dev_tools_ui.h"

// Initialize UI
zepra::DevToolsUI devToolsUI;
devToolsUI.initialize(devTools);

// Show panels
devToolsUI.showPanel(zepra::DevToolsPanel::CONSOLE);
devToolsUI.showPanel(zepra::DevToolsPanel::NETWORK);
devToolsUI.showPanel(zepra::DevToolsPanel::PERFORMANCE);

// Configure console
zepra::ConsoleFilter filter;
filter.showLog = true;
filter.showError = true;
filter.searchText = "error";
devToolsUI.setConsoleFilter(filter);

// Execute console command
devToolsUI.executeConsoleCommand("console.log('Hello from DevTools UI');");

// Start performance recording
devToolsUI.startPerformanceRecording();

// Export data
devToolsUI.exportNetworkLog("network_log.har");
devToolsUI.exportPerformanceData("performance_data.json");`} />

              <h2>🚀 Advanced Features</h2>
              <h3>Node.js Module Management</h3>
              <CodeBlock language="cpp" code={`// Update available modules
devToolsUI.updateNodeModules();

// Install package
devToolsUI.installNodePackage("express", "4.18.2");
devToolsUI.installNodePackage("lodash", "4.17.21");

// Execute Node.js script
devToolsUI.executeNodeScript(R"(
    const express = require('express');
    const app = express();

    app.get('/', (req, res) => {
        res.json({ message: 'Hello from Node.js!' });
    });

    console.log('Express app created');
    return 'Server ready on port 3000';
)");`} />

              <h3>Network Monitoring</h3>
              <CodeBlock language="cpp" code={`// Enable network monitoring
webKitEngine.enableNetworkMonitoring(true);

// Get network data
auto requests = webKitEngine.getNetworkRequests();
auto responses = webKitEngine.getNetworkResponses();

// Configure network filter
zepra::NetworkFilter filter;
filter.showXHR = true;
filter.showJS = true;
filter.statusFilter = "200,404";
devToolsUI.setNetworkFilter(filter);

// Export network log
devToolsUI.exportNetworkLog("network_analysis.har");`} />

              <h3>Performance Profiling</h3>
              <CodeBlock language="cpp" code={`// Start performance monitoring
webKitEngine.startPerformanceMonitoring();

// Get performance metrics
auto metrics = webKitEngine.getPerformanceMetrics();
std::cout << "Load time: " << metrics.loadComplete << "ms" << std::endl;
std::cout << "First paint: " << metrics.firstPaint << "ms" << std::endl;

// Export performance data
devToolsUI.exportPerformanceData("performance_profile.json");`} />

              <h2>🔧 Configuration</h2>
              <h3>Environment Variables</h3>
              <CodeBlock language="bash" code={`# Node.js backend
PORT=6329
NODE_ENV=development
FRONTEND_URL=http://localhost:3000

# Browser settings
ZEPRA_DEVTOOLS_ENABLED=true
ZEPRA_NODE_INTEGRATION=true
ZEPRA_NETWORK_MONITORING=true
ZEPRA_PERFORMANCE_MONITORING=true`} />

              <h3>Settings File</h3>
              <CodeBlock language="json" code={`{
    "devTools": {
        "enabled": true,
        "nodeIntegration": true,
        "networkMonitoring": true,
        "performanceMonitoring": true,
        "preserveLog": true,
        "showTimestamps": true
    },
    "ui": {
        "theme": "dark",
        "fontSize": 14,
        "colorScheme": "dark",
        "layout": "default",
        "autoRefresh": true,
        "refreshInterval": 1000
    },
    "webkit": {
        "enableJavaScript": true,
        "enableWebGL": true,
        "enableDevTools": true,
        "enableNodeIntegration": true,
        "maxMemoryUsage": 1024,
        "enableCaching": true
    }
}`} />

              <h2>🎯 Keyboard Shortcuts</h2>
              <h3>Default Shortcuts</h3>
              <ul>
                <li><code>F12</code> - Toggle Developer Tools</li>
                <li><code>Ctrl+Shift+I</code> - Open Inspector</li>
                <li><code>Ctrl+Shift+J</code> - Open Console</li>
                <li><code>Ctrl+Shift+C</code> - Inspect Element</li>
                <li><code>Ctrl+Shift+N</code> - Open Network Panel</li>
                <li><code>Ctrl+Shift+P</code> - Open Performance Panel</li>
                <li><code>Ctrl+R</code> - Reload page</li>
                <li><code>Ctrl+Shift+R</code> - Hard reload</li>
                <li><code>Ctrl+U</code> - View page source</li>
                <li><code>Ctrl+Shift+M</code> - Toggle device mode</li>
              </ul>

              <h3>Custom Shortcuts</h3>
              <CodeBlock language="cpp" code={`// Register custom shortcuts
devToolsUI.registerShortcut("Ctrl+Shift+Z", []() {
    std::cout << "Custom shortcut executed" << std::endl;
});

devToolsUI.registerShortcut("F5", []() {
    webKitEngine.reload();
});`} />

              <h2>📈 Performance Optimization</h2>
              <h3>Memory Management</h3>
              <CodeBlock language="cpp" code={`// Set memory limits
webKitEngine.setMemoryLimit(1024 * 1024 * 1024); // 1GB

// Monitor memory usage
size_t usage = webKitEngine.getMemoryUsage();
size_t limit = webKitEngine.getMemoryLimit();

// Garbage collection
webKitEngine.garbageCollect();

// Clear caches
webKitEngine.clearCache();
webKitEngine.clearMemoryCache();`} />

              <h3>Caching Strategy</h3>
              <CodeBlock language="cpp" code={`// Enable caching
webKitEngine.setCacheEnabled(true);
webKitEngine.setCacheSize(100 * 1024 * 1024); // 100MB

// Configure cache policies
webKitEngine.setCustomHeaders({
    {"Cache-Control", "max-age=3600"},
    {"ETag", "zepra-browser-v3.0"}
});`} />

              <h2>🔍 Debugging Features</h2>
              <h3>Console Debugging</h3>
              <CodeBlock language="cpp" code={`// Log different levels
devTools->log("Info message", zepra::ConsoleLevel::INFO);
devTools->log("Warning message", zepra::ConsoleLevel::WARN);
devTools->log("Error message", zepra::ConsoleLevel::ERROR);

// Log with source information
devTools->log("Debug message", "app.js", 42, 10);

// Clear console
devTools->clearConsole();`} />

              <h3>Network Debugging</h3>
              <CodeBlock language="cpp" code={`// Monitor network requests
devTools->logNetworkRequest({
    .url = "https://api.example.com/data",
    .method = "POST",
    .headers = "Content-Type: application/json",
    .postData = "{\\"key\\":\\"value\\"}"
});

// Monitor network responses
devTools->logNetworkResponse({
    .url = "https://api.example.com/data",
    .statusCode = 200,
    .statusText = "OK",
    .headers = "Content-Type: application/json",
    .body = "{\\"result\\":\\"success\\"}"
});`} />

              <h2>🎨 UI Customization</h2>
              <h3>Themes</h3>
              <CodeBlock language="cpp" code={`// Available themes
devToolsUI.setTheme("light");   // Light theme
devToolsUI.setTheme("dark");    // Dark theme
devToolsUI.setTheme("auto");    // System theme`} />

              <h3>Layout</h3>
              <CodeBlock language="cpp" code={`// Available layouts
devToolsUI.setLayout("default");     // Default layout
devToolsUI.setLayout("compact");     // Compact layout
devToolsUI.setLayout("expanded");    // Expanded layout
devToolsUI.setLayout("custom");      // Custom layout`} />

              <h3>Font and Colors</h3>
              <CodeBlock language="cpp" code={`// Font settings
devToolsUI.setFontSize(12);          // Small
devToolsUI.setFontSize(14);          // Medium
devToolsUI.setFontSize(16);          // Large

// Color schemes
devToolsUI.setColorScheme("light");  // Light colors
devToolsUI.setColorScheme("dark");   // Dark colors
devToolsUI.setColorScheme("high-contrast"); // High contrast`} />

              <h2>🚀 Getting Started</h2>
              <h3>1. Build the Project</h3>
              <CodeBlock language="bash" code={`# Clone the repository
git clone https://github.com/ketivee/zepra-browser.git
cd zepra-browser

# Build with CMake
mkdir build && cd build
cmake ..
make -j$(nproc)

# Or use the build script
./build.sh`} />

              <h3>2. Start the Backend</h3>
              <CodeBlock language="bash" code={`# Install Node.js dependencies
cd ketiveeserchengin/backend
npm install

# Start the server
npm start
# or
node server.js`} />

              <h3>3. Run the Browser</h3>
              <CodeBlock language="bash" code={`# From the build directory
./bin/zepra

# Or use the startup script
./start_browser.bat`} />

              <h3>4. Open Developer Tools</h3>
              <ul>
                <li>Press <code>F12</code> to open developer tools</li>
                <li>Use <code>Ctrl+Shift+I</code> for inspector</li>
                <li>Use <code>Ctrl+Shift+J</code> for console</li>
                <li>Use <code>Ctrl+Shift+N</code> for network panel</li>
              </ul>

              <hr />

              <p><strong>Zepra Browser</strong> - Advanced Developer Tools for Modern Web Development</p>

            </div>
          </div>
        </main>
      </div>

    </div>
  );
}
