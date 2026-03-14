import React from 'react';

export default function LicensePage() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-purple-500/30 font-sans flex flex-col">
      <main className="flex-grow max-w-4xl mx-auto px-6 pt-12 pb-20 w-full text-zinc-300">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600">
          KetiveeAI Public License
        </h1>
        <h2 className="text-xl text-zinc-400 mb-8 font-medium">
          KPL Version 2.0 — Effective 2025
        </h2>
        
        <div className="space-y-8 text-zinc-400 leading-relaxed">
          <blockquote className="border-l-4 border-purple-500/50 pl-4 py-2 italic text-zinc-300 bg-white/5 rounded-r">
            Copyright (c) 2025 KetiveeAI. All rights reserved, except as expressly granted in this license.
          </blockquote>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4 mt-12">1. Preamble</h2>
            <p className="mb-4">
              This license governs the use, modification, and distribution of ZepraBrowser, ZepraScript, NXRender, NXSVG, and all associated components authored by KetiveeAI. It is designed to balance open collaboration with the protection of original authorship, trademark identity, and long-term sustainability of the project.
            </p>
            <p>
              This is not a restriction on learning. It is a protection of origin.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4 mt-12">2. Definitions</h2>
            <div className="overflow-x-auto rounded-xl border border-white/10 bg-white/5">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/10 bg-white/5">
                    <th className="p-4 text-white font-medium">Term</th>
                    <th className="p-4 text-white font-medium">Meaning</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  <tr>
                    <td className="p-4 font-medium text-white">Software</td>
                    <td className="p-4">ZepraBrowser, ZepraScript, NXRender, NXSVG, and all associated source code, binaries, and documentation</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-white">KetiveeAI</td>
                    <td className="p-4">The copyright holder, trademark owner, and original author</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-white">Contributor</td>
                    <td className="p-4">Any person or entity that submits code, documentation, or materials to the Software</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-white">Derivative Work</td>
                    <td className="p-4">Any modification, adaptation, translation, or work based substantially on the Software</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-white">You</td>
                    <td className="p-4">The individual or legal entity exercising rights under this license</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4 mt-12">3. Permissions</h2>
            
            <h3 className="text-xl font-medium text-zinc-200 mb-3 mt-6">3.1 Use</h3>
            <p className="mb-4">You may use the Software for any purpose — personal, educational, research, or commercial — without restriction or royalty, subject to the conditions in this license.</p>
            
            <h3 className="text-xl font-medium text-zinc-200 mb-3 mt-6">3.2 Study and Modification</h3>
            <p className="mb-4">You may read, study, and modify the Software. You may create Derivative Works for any purpose, including internal deployment and research.</p>
            
            <h3 className="text-xl font-medium text-zinc-200 mb-3 mt-6">3.3 Redistribution</h3>
            <p className="mb-3">You may redistribute the Software, in original or modified form, provided that all of the following conditions are met:</p>
            <ul className="list-decimal pl-6 space-y-2">
              <li>This license file is included in full with every distribution</li>
              <li>All original copyright notices remain intact and unaltered</li>
              <li>Modifications are clearly documented and distinguished from the original</li>
              <li>The trademark names listed in Section 5 are not used in violation of that section</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4 mt-12">4. Contributor License Agreement</h2>
            <p className="mb-3">By submitting any contribution to this project, you agree to the following terms:</p>
            <ul className="list-decimal pl-6 space-y-2">
              <li>You retain full copyright ownership of your contribution</li>
              <li>You grant KetiveeAI a perpetual, irrevocable, worldwide, royalty-free license to use, modify, sublicense, and distribute your contribution as part of the Software</li>
              <li>You confirm that you have the legal right to submit the contribution</li>
              <li>You confirm that your contribution does not incorporate code derived from V8, SpiderMonkey, WebKit, Blink, Gecko, or any other browser engine without prior written disclosure to KetiveeAI</li>
              <li>Your name will be recorded in the official contributor acknowledgements</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4 mt-12">5. Trademark Policy</h2>
            <p className="mb-3">The following are registered trademarks of KetiveeAI:</p>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li><strong>ZepraBrowser</strong></li>
              <li><strong>ZepraScript</strong></li>
              <li><strong>NXRender</strong></li>
              <li><strong>NXSVG</strong></li>
              <li><strong>KetiveeAI</strong></li>
              <li><strong>NeolyxOS</strong></li>
              <li><strong>HiiFie</strong></li>
            </ul>
            <p className="mb-4">
              You may not use any of these names as the name or primary identifier of your own product, service, or project without prior written permission from KetiveeAI.
            </p>
            <p className="mb-3">You may use these names to accurately describe the original Software. For example:</p>
            <div className="p-4 rounded-lg bg-white/5 font-mono text-sm space-y-2 border border-white/10 text-zinc-300">
              <div className="flex gap-4"><span className="text-green-400 w-24">Permitted:</span> <span>"Based on ZepraScript by KetiveeAI"</span></div>
              <div className="flex gap-4"><span className="text-green-400 w-24">Permitted:</span> <span>"Powered by ZepraScript"</span></div>
              <div className="flex gap-4"><span className="text-red-400 w-24">Prohibited:</span> <span>"ZepraScript Pro" or "ZepraBrowser Lite"</span></div>
            </div>
            <p className="mt-4">
              To request trademark use, contact: <a href="mailto:licence@ketivee.com" className="text-blue-400 hover:text-white transition-colors">licence@ketivee.com</a>
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4 mt-12">6. Patent Grant</h2>
            <p className="mb-4">
              Each Contributor grants You a perpetual, worldwide, non-exclusive, royalty-free patent license to make, use, sell, and distribute their contributions as incorporated into the Software.
            </p>
            <p>
              Does not extend to any use of the Software in a product or service whose primary purpose is to compete directly with KetiveeAI's commercial offerings.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4 mt-12">7. Commercial Embedding</h2>
            <div className="overflow-x-auto rounded-xl border border-white/10 bg-white/5 mb-6">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/10 bg-white/5">
                    <th className="p-4 text-white font-medium">Use Case</th>
                    <th className="p-4 text-white font-medium">Terms</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  <tr>
                    <td className="p-4 text-zinc-300">Open source projects</td>
                    <td className="p-4 text-green-400">Free, no license required</td>
                  </tr>
                  <tr>
                    <td className="p-4 text-zinc-300">Internal tools and non-commercial use</td>
                    <td className="p-4 text-green-400">Free, no license required</td>
                  </tr>
                  <tr>
                    <td className="p-4 text-zinc-300">Commercial products where ZepraScript is a primary scripting component</td>
                    <td className="p-4 text-purple-400 font-medium">Commercial license required</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mb-4">
              To obtain a commercial embedding license, contact: <a href="mailto:licence@ketivee.com" className="text-blue-400 hover:text-white transition-colors">licence@ketivee.com</a>
            </p>
            <p className="text-sm text-zinc-400 italic">
              This dual-license model is consistent with established practice in engine licensing, including Qt and MySQL, and is designed to ensure the long-term sustainability of the project while keeping the Software freely available to the broader community.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4 mt-12">8. Attribution Requirements</h2>
            <p className="mb-4">
              All distributions, Derivative Works, and products that embed the Software must include the following attribution in documentation, about screens, or an equivalent location:
            </p>
            <div className="p-6 rounded-lg bg-zinc-900 font-mono text-sm border border-zinc-800 text-zinc-300 leading-relaxed overflow-x-auto">
              ZepraBrowser / ZepraScript<br />
              Copyright (c) 2025 KetiveeAI<br />
              Licensed under KPL-2.0<br />
              <a href="https://zepra.ketivee.com/license" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-white transition-colors hover:underline">https://zepra.ketivee.com/license</a>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4 mt-12">9. Restrictions</h2>
            <p className="mb-3">The following actions are not permitted under this license:</p>
            <ul className="list-decimal pl-6 space-y-2">
              <li>Using any trademark listed in Section 5 as a product name without written permission</li>
              <li>Removing, altering, or obscuring any copyright, trademark, or license notice</li>
              <li>Claiming original authorship of the Software or any substantial portion of it</li>
              <li>Initiating patent litigation against KetiveeAI or any Contributor alleging that the Software infringes your patents</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4 mt-12">10. Warranty Disclaimer</h2>
            <div className="p-4 border border-zinc-800 bg-zinc-900/50 rounded-lg">
              <p className="uppercase text-sm tracking-wider text-zinc-400 leading-relaxed">
                THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED. KETIVEEAI DISCLAIMS ALL WARRANTIES, INCLUDING BUT NOT LIMITED TO WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE, AND NON-INFRINGEMENT. THE ENTIRE RISK AS TO THE QUALITY AND PERFORMANCE OF THE SOFTWARE IS WITH YOU.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4 mt-12">11. Limitation of Liability</h2>
            <div className="p-4 border border-zinc-800 bg-zinc-900/50 rounded-lg">
              <p className="uppercase text-sm tracking-wider text-zinc-400 leading-relaxed">
                TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, IN NO EVENT SHALL KETIVEEAI OR ANY CONTRIBUTOR BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES ARISING OUT OF OR IN CONNECTION WITH THIS LICENSE OR THE USE OF THE SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4 mt-12">12. Termination</h2>
            <p className="mb-3">Your rights under this license terminate automatically and without notice if you:</p>
            <ul className="list-decimal pl-6 space-y-2 mb-4">
              <li>Violate the trademark restrictions in Section 5</li>
              <li>Initiate patent litigation as described in Section 9</li>
              <li>Remove or alter any copyright, trademark, or attribution notice</li>
              <li>Distribute the Software in a manner that violates Section 3</li>
            </ul>
            <p>
              Upon termination, you must cease all use of the Software and destroy all copies in your possession or control. Sections 8, 10, 11, and 13 survive termination.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4 mt-12">13. Governing Law</h2>
            <p>
              This license is governed by and construed in accordance with the laws of India. Any dispute arising under or in connection with this license shall be subject to the exclusive jurisdiction of the courts of India.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4 mt-12">14. License Versioning</h2>
            <p>
              KetiveeAI may publish revised versions of this license from time to time. Each version will be given a distinct version number. You may continue operating under the version under which you received the Software, or you may elect to adopt any later version published by KetiveeAI.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4 mt-12">15. Contact</h2>
            <div className="p-6 rounded-xl border border-white/10 bg-white/5 space-y-3">
              <h3 className="text-lg font-semibold text-white mb-2">KetiveeAI</h3>
              <div className="flex flex-col sm:flex-row gap-2 sm:gap-4"><span className="text-zinc-400 w-32">License inquiries:</span> <a href="mailto:licence@ketivee.com" className="text-blue-400 hover:text-white transition-colors">licence@ketivee.com</a></div>
              <div className="flex flex-col sm:flex-row gap-2 sm:gap-4"><span className="text-zinc-400 w-32">General contact:</span> <a href="https://about.ketivee.com" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-white transition-colors">https://about.ketivee.com</a></div>
              <div className="flex flex-col sm:flex-row gap-2 sm:gap-4"><span className="text-zinc-400 w-32">GitHub:</span> <a href="https://github.com/KetiveeAI" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-white transition-colors">https://github.com/KetiveeAI</a></div>
            </div>
          </section>

          <div className="mt-16 pt-8 border-t border-white/10 text-center text-sm text-zinc-500 space-y-2">
            <p className="font-medium text-zinc-400">KetiveeAI Public License, Version 2.0</p>
            <p>ZepraBrowser and ZepraScript — Built in India. Independent by design.</p>
            <p>Copyright (c) 2025 KetiveeAI — <a href="https://about.ketivee.com" className="hover:text-zinc-300 transition-colors">https://about.ketivee.com</a></p>
          </div>
        </div>
      </main>
    </div>
  );
}
