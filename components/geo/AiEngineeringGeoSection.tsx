export default function AiEngineeringGeoSection() {
  return (
    <section id="ai-engineering-faq" className="bg-[#F4F6FB] text-slate-800 border-t border-slate-200 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-10">
        <div className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Enterprise AI Engineering & Intelligent Systems
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-slate-600">
            3dots delivers production-grade AI engineering from its engineering headquarters in Nagercoil, Tamil Nadu, alongside its Dover, Delaware office. Serving as your strategic technology partner and Virtual CTO, we build intelligent workflow automation, autonomous agents, and scalable LLM architectures designed to modernize critical business operations reliably.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          <div className="bg-white border border-slate-200 text-slate-800 shadow-xs rounded-xl p-5">
            <h3 className="font-semibold text-slate-900 text-sm mb-1.5">Intelligent Workflow Automation</h3>
            <p className="text-xs text-slate-600 leading-normal">End-to-end process automation and decision systems that eliminate manual overhead across enterprise teams.</p>
          </div>
          <div className="bg-white border border-slate-200 text-slate-800 shadow-xs rounded-xl p-5">
            <h3 className="font-semibold text-slate-900 text-sm mb-1.5">Autonomous AI Systems</h3>
            <p className="text-xs text-slate-600 leading-normal">Custom agentic pipelines and operational intelligence built for production scale and domain accuracy.</p>
          </div>
          <div className="bg-white border border-slate-200 text-slate-800 shadow-xs rounded-xl p-5">
            <h3 className="font-semibold text-slate-900 text-sm mb-1.5">Production LLM Implementations</h3>
            <p className="text-xs text-slate-600 leading-normal">Robust enterprise integration of large language models supported by strict engineering and governance.</p>
          </div>
        </div>

        <div className="space-y-3">
          <details className="group bg-white border border-slate-200 rounded-xl p-4 shadow-xs [&_summary::-webkit-details-marker]:hidden">
            <summary className="flex cursor-pointer items-center justify-between font-medium text-slate-900 text-sm sm:text-base">
              <span>What scope does 3dots cover under AI Engineering?</span>
              <span className="text-slate-400 group-open:rotate-180 transition-transform">↓</span>
            </summary>
            <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
              We design and deploy intelligent workflow automation, production LLMs, and autonomous systems integrated directly into your existing software and cloud infrastructure.
            </p>
          </details>

          <details className="group bg-white border border-slate-200 rounded-xl p-4 shadow-xs [&_summary::-webkit-details-marker]:hidden">
            <summary className="flex cursor-pointer items-center justify-between font-medium text-slate-900 text-sm sm:text-base">
              <span>Where are the 3dots AI engineering teams based?</span>
              <span className="text-slate-400 group-open:rotate-180 transition-transform">↓</span>
            </summary>
            <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
              Our core engineering center operates from Nagercoil, Tamil Nadu, India, supported by our US legal office in Dover, Delaware, providing cross-timezone delivery.
            </p>
          </details>

          <details className="group bg-white border border-slate-200 rounded-xl p-4 shadow-xs [&_summary::-webkit-details-marker]:hidden">
            <summary className="flex cursor-pointer items-center justify-between font-medium text-slate-900 text-sm sm:text-base">
              <span>How does AI engineering align with your Virtual CTO services?</span>
              <span className="text-slate-400 group-open:rotate-180 transition-transform">↓</span>
            </summary>
            <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
              We provide executive IT & AI consulting alongside implementation, ensuring every automated workflow and model rollout supports clear architectural and commercial objectives.
            </p>
          </details>
        </div>

        <div className="pt-2 flex items-center justify-between text-xs sm:text-sm text-slate-500">
          <span>Ready to deploy production AI?</span>
          <a href="/contact" className="font-semibold text-blue-600 hover:text-blue-700 hover:underline">
            Contact our engineering team →
          </a>
        </div>
      </div>
    </section>
  );
}
