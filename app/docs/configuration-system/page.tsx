import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Home, Blocks, Command } from 'lucide-react';

export default function ConfigSystemDoc() {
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
                      <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-400 tracking-tight">Configuration System</h1>
                      <p className="text-purple-400 mt-2 text-sm font-mono tracking-wide">Global runtime configurations</p>
                  </div>
              </div>

              <div 
                className="prose prose-invert prose-purple min-w-full max-w-none prose-h2:border-b prose-h2:border-white/10 prose-h2:pb-2 prose-a:text-purple-400 hover:prose-a:text-purple-300 prose-pre:bg-[#12121a] prose-pre:border prose-pre:border-white/5 prose-pre:rounded-xl"
                dangerouslySetInnerHTML={{ __html: "\n\n\n\n\n<h1>Ketivee OS Dual Configuration System</h1>\n<h2>Overview</h2>\n<p>The Ketivee OS uses a dual configuration system to handle different types of settings:</p>\n<ul>\n<li><strong><code>.ncf</code></strong> (Network Configuration Format) - INI-style for low-level system and boot settings</li>\n<li><strong><code>.tie</code></strong> (Technology Integration Environment) - JSON-style for rich application configurations</li>\n</ul>\n<h2>File Formats</h2>\n<h3>.ncf (Network Configuration Format)</h3>\n<p>INI-style configuration files for low-level system settings, boot configuration, and hardware detection.</p>\n<p><strong>Features:</strong>\n- Tree-like structure connecting all system branches\n- Section-based organization <code>[section]</code>\n- Key-value pairs <code>key = value</code>\n- Comments with <code>#</code>\n- Minimal parser for bootloader compatibility</p>\n<p><strong>Example:</strong></p>\n<pre><code class=\"language-ini\">[system]\nname = &quot;Ketivee OS&quot;\nversion = &quot;1.0.0&quot;\narchitecture = &quot;x86_64&quot;\n\n[network]\nhostname = &quot;ketivee-system&quot;\ndhcp_enabled = &quot;true&quot;\ndns_servers = &quot;8.8.8.8,8.8.4.4&quot;\n\n[security]\nfirewall = &quot;enabled&quot;\nencryption = &quot;aes256&quot;\nsandbox_level = &quot;strict&quot;\n</code></pre>\n<h3>.tie (Technology Integration Environment)</h3>\n<p>JSON-style configuration files for applications, installation automation, and rich settings.</p>\n<p><strong>Features:</strong>\n- JSON-based structure for complex configurations\n- Installation automation with recipes\n- App permissions and sandbox settings\n- Feature flags and dependencies\n- Cross-platform compatibility</p>\n<p><strong>Example:</strong></p>\n<pre><code class=\"language-json\">{\n  &quot;app_info&quot;: {\n    &quot;name&quot;: &quot;Zepra Browser&quot;,\n    &quot;version&quot;: &quot;1.0.0&quot;,\n    &quot;developer&quot;: &quot;Ketivee Team&quot;\n  },\n  &quot;dependencies&quot;: {\n    &quot;system&quot;: [&quot;libcurl&quot;, &quot;sdl2&quot;, &quot;webkit2gtk&quot;]\n  },\n  &quot;sandbox&quot;: {\n    &quot;level&quot;: &quot;trusted&quot;,\n    &quot;memory_limit&quot;: &quot;512MB&quot;,\n    &quot;network_connections&quot;: 10\n  },\n  &quot;install_recipe&quot;: &quot;mkdir /opt/zepra\\ncopy zepra_browser /opt/zepra/\\ninstall libcurl-dev&quot;\n}\n</code></pre>\n<h2>Usage</h2>\n<h3>Loading Configurations</h3>\n<pre><code class=\"language-cpp\">#include &quot;config_manager.h&quot;\n\nzepra::ConfigManager config;\n\n// Load NCF file\nif (config.loadConfig(&quot;system.ncf&quot;, zepra::ConfigFileType::NCF)) {\n    std::string osName = config.getValue(&quot;system&quot;, &quot;name&quot;);\n    std::string version = config.getValue(&quot;system&quot;, &quot;version&quot;);\n}\n\n// Load TIE file\nif (config.loadConfig(&quot;app.tie&quot;, zepra::ConfigFileType::TIE)) {\n    std::string appName = config.getValue(&quot;app_info&quot;, &quot;name&quot;);\n    std::string installRecipe = config.getInstallRecipe();\n}\n</code></pre>\n<h3>Modifying Configurations</h3>\n<pre><code class=\"language-cpp\">// Set values\nconfig.setValue(&quot;network&quot;, &quot;hostname&quot;, &quot;new-hostname&quot;);\nconfig.setValue(&quot;security&quot;, &quot;firewall&quot;, &quot;enabled&quot;);\n\n// Remove values\nconfig.removeValue(&quot;network&quot;, &quot;old_setting&quot;);\n\n// Save changes\nconfig.saveConfig(&quot;modified.ncf&quot;, zepra::ConfigFileType::NCF);\n</code></pre>\n<h3>Installation Automation</h3>\n<pre><code class=\"language-cpp\">// Process installation recipe from TIE file\nif (config.processInstallRecipe()) {\n    std::cout &lt;&lt; &quot;Installation completed successfully&quot; &lt;&lt; std::endl;\n}\n</code></pre>\n<h2>Configuration Categories</h2>\n<h3>System Configuration (.ncf)</h3>\n<p><strong>Core Sections:</strong>\n- <code>[system]</code> - OS name, version, architecture\n- <code>[hardware]</code> - CPU, memory, GPU detection\n- <code>[boot]</code> - Bootloader settings, kernel parameters\n- <code>[network]</code> - Network configuration, DNS, hostname\n- <code>[security]</code> - Firewall, encryption, sandbox levels\n- <code>[services]</code> - System services status\n- <code>[storage]</code> - File system, swap, cache settings\n- <code>[performance]</code> - CPU governor, memory settings\n- <code>[development]</code> - Development tools and SDK paths</p>\n<h3>Application Configuration (.tie)</h3>\n<p><strong>Core Sections:</strong>\n- <code>app_info</code> - Application metadata\n- <code>dependencies</code> - System and development dependencies\n- <code>installation</code> - Installation type and settings\n- <code>permissions</code> - File system, network, system access\n- <code>sandbox</code> - Security and resource limits\n- <code>features</code> - Feature flags and capabilities\n- <code>ui</code> - User interface settings\n- <code>security</code> - Security and privacy settings\n- <code>performance</code> - Performance optimization\n- <code>install_recipe</code> - Automated installation commands</p>\n<h2>Installation Recipes</h2>\n<p>TIE files can contain installation recipes that automate the installation process:</p>\n<pre><code class=\"language-bash\"># Recipe commands\nmkdir /opt/app                    # Create directory\ncopy app_binary /opt/app/         # Copy files\ninstall dependency_package        # Install dependencies\ncreate_desktop_entry /opt/app/app # Create desktop entry\nregister_mime_types              # Register file associations\nupdate_desktop_database          # Update system database\n</code></pre>\n<h2>Security Features</h2>\n<h3>Sandbox Integration</h3>\n<p>Both configuration types integrate with the sandbox system:</p>\n<pre><code class=\"language-cpp\">// NCF - System-wide sandbox settings\n[sandbox]\ndefault_level = &quot;strict&quot;\nmemory_limit = &quot;512MB&quot;\nnetwork_access = &quot;restricted&quot;\n\n// TIE - App-specific sandbox settings\n&quot;sandbox&quot;: {\n    &quot;level&quot;: &quot;trusted&quot;,\n    &quot;memory_limit&quot;: &quot;1GB&quot;,\n    &quot;network_connections&quot;: 20,\n    &quot;file_handles&quot;: 100\n}\n</code></pre>\n<h3>Permission Management</h3>\n<p>TIE files define app permissions:</p>\n<pre><code class=\"language-json\">&quot;permissions&quot;: {\n    &quot;file_system&quot;: {\n        &quot;read&quot;: [&quot;/home/*&quot;, &quot;/tmp/*&quot;],\n        &quot;write&quot;: [&quot;/home/*/Downloads&quot;],\n        &quot;execute&quot;: []\n    },\n    &quot;network&quot;: {\n        &quot;allowed_hosts&quot;: [&quot;*.ketivee.org&quot;],\n        &quot;ports&quot;: [&quot;80&quot;, &quot;443&quot;]\n    }\n}\n</code></pre>\n<h2>Testing</h2>\n<p>Run the configuration test to verify functionality:</p>\n<pre><code class=\"language-bash\"># Build the test\ncmake --build . --target config_test\n\n# Run the test\n./bin/config_test\n</code></pre>\n<p>The test will:\n1. Load example .ncf and .tie files\n2. Read and modify configuration values\n3. Process installation recipes\n4. Validate configurations\n5. Create new configuration files</p>\n<h2>Integration with Platform Infrastructure</h2>\n<p>The configuration system integrates with:</p>\n<ul>\n<li><strong>SandboxManager</strong> - Security and resource management</li>\n<li><strong>PlatformInfrastructure</strong> - App store, video, cloud platforms</li>\n<li><strong>KetiveeSearch</strong> - Search engine configuration</li>\n<li><strong>WebKit Engine</strong> - Browser engine settings</li>\n</ul>\n<h2>Future Extensions</h2>\n<h3>Planned Features:</h3>\n<ul>\n<li>Configuration validation schemas</li>\n<li>Configuration encryption</li>\n<li>Remote configuration management</li>\n<li>Configuration versioning</li>\n<li>Configuration templates</li>\n<li>Multi-language support</li>\n<li>Configuration backup and restore</li>\n</ul>\n<h3>Platform Integration:</h3>\n<ul>\n<li>App store configuration management</li>\n<li>Video platform settings</li>\n<li>Cloud platform configuration</li>\n<li>CDN and analytics settings</li>\n<li>User preference management</li>\n</ul>\n<h2>Best Practices</h2>\n<ol>\n<li><strong>Use .ncf for system-level settings</strong> that need to be accessible during boot</li>\n<li><strong>Use .tie for application configurations</strong> with rich features and automation</li>\n<li><strong>Validate configurations</strong> before applying them</li>\n<li><strong>Use installation recipes</strong> for automated deployment</li>\n<li><strong>Follow security guidelines</strong> for permission settings</li>\n<li><strong>Document configuration options</strong> in comments</li>\n<li><strong>Version control configurations</strong> for tracking changes</li>\n<li><strong>Test configurations</strong> in sandboxed environments</li>\n</ol>\n<h2>Examples</h2>\n<p>See the <code>configs/</code> directory for example configuration files:\n- <code>system.ncf</code> - Complete system configuration\n- <code>zepra_browser.tie</code> - Browser application configuration\n- Generated test files from running <code>config_test</code> </p>\n\n        \n                " }}
              />
          </div>
        </main>
      </div>
    </div>
  );
}
