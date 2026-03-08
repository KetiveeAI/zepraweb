import React from 'react';

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-purple-500/30 font-sans flex flex-col">
      <main className="flex-grow max-w-4xl mx-auto px-6 pt-12 pb-20 w-full text-zinc-300">
        <h1 className="text-4xl md:text-5xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600">
          Terms of Service
        </h1>
        
        <div className="space-y-8 text-zinc-400 leading-relaxed">
          <p>
            To use ZepraBrowser and the KetiveeAI ecosystem, you must accept:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li><a href="https://policy.ketivee.com/terms" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-white transition-colors">The KetiveeAI Terms of Service</a></li>
            <li>These ZepraBrowser Additional Terms</li>
          </ul>
          <p>
            Terms not defined here have the meanings given in <a href="https://policy.ketivee.com/terms" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-white transition-colors">the KetiveeAI Terms of Service</a>.
            Together, these documents are referred to as the "Terms."
          </p>
          
          <p>These Terms describe:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>what you can expect from KetiveeAI when using ZepraBrowser</li>
            <li>what we expect from you when using our services</li>
          </ul>
          
          <p>
            We also encourage you to read our <a href="https://policy.ketivee.com/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-white transition-colors">Privacy Policy</a> to understand how we collect, manage, export, and delete your data.
          </p>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4 mt-12">1. Our Service</h2>
            <p className="mb-4">ZepraBrowser provides browsing and rendering services within the KetiveeAI ecosystem.</p>
            <p className="mb-2">These services may include:</p>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>highly optimized web page rendering via NXRender</li>
              <li>Javascript execution via ZepraScript engine</li>
              <li>developer tools and APIs</li>
            </ul>
            <p>Certain features or benefits may not be available in all regions and may be subject to additional restrictions.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4 mt-12">2. AI Services</h2>
            <p className="mb-4">Some ZepraBrowser features use KetiveeAI processing resources.</p>
            <p className="mb-2">Access to these features may require AI credits or AI plan allocations.</p>
            <p className="mb-2">AI credits may be used to process tasks such as:</p>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>generating content</li>
              <li>processing AI requests</li>
              <li>running AI compute workloads</li>
            </ul>
            <p className="mb-4">The number of credits required for an action will be displayed within the product interface.</p>
            <p className="mb-2">KetiveeAI may modify credit costs or AI resource allocation when necessary.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4 mt-12">3. Purchase and Payment</h2>
            <p className="mb-4">Contributions to the ZepraBrowser open-source project are non-refundable donations unless explicitly stated otherwise.</p>
            <p className="mb-2">For any paid cloud services associated with the browser:</p>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>payment will be charged at the start of each billing cycle</li>
              <li>your subscription will automatically renew unless cancelled</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4 mt-12">4. Cancellations and Refunds</h2>
            <p className="mb-4">You may cancel your cloud-based subscriptions at any time.</p>
            <p className="mb-4">Refund eligibility depends on the type of service purchased and applicable consumer laws.</p>
            <p className="mb-2">Refunds may be granted for:</p>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>duplicate payments</li>
              <li>billing errors</li>
              <li>technical service failures</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4 mt-12">5. Open Source Usage</h2>
            <p className="mb-4">ZepraBrowser makes its core engine available under open-source licenses as defined in the repository.</p>
            <p className="mb-4">Users must adhere to the terms of the specific licenses when modifying, distributing, or embedding the browser engine.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4 mt-12">6. Leaving the Service</h2>
            <p className="mb-4">You may stop using ZepraBrowser and associated services at any time.</p>
            <p className="mb-4">If you choose to close a synchronized KetiveeAI account, you may lose access to stored data and services associated with that account after the applicable retention period.</p>
            <p>Before closing an account, users should export or download any data they wish to retain.</p>
          </section>

          <div className="mt-16 p-6 rounded-xl border border-white/10 bg-white/5">
            <h3 className="text-lg font-semibold text-white mb-2">Legal Links</h3>
            <ul className="space-y-2 text-sm">
                <li><a href="https://policy.ketivee.com" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-white transition-colors">Ketivee Policy Portal</a></li>
                <li><a href="https://policy.ketivee.com/terms" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-white transition-colors">Ketivee Terms</a></li>
                <li><a href="https://policy.ketivee.com/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-white transition-colors">Ketivee Privacy Policy</a></li>
                <li><a href="https://policy.ketivee.com/zeprapolicy&term" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-white transition-colors">Zepra specific Policy & Terms</a></li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}
