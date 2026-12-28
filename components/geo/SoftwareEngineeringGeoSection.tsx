export default function SoftwareEngineeringGeoSection() {
  return (
    <section id="software-engineering-overview" className="bg-[#F4F6FB] text-slate-800 border-t border-slate-200 py-16 px-6">
      <div className="max-w-5xl mx-auto space-y-8">
        <div className="space-y-3 max-w-3xl">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900">Software Engineering by 3dots in Nagercoil</h2>
          <p className="text-base leading-relaxed text-slate-600">
            3dots delivers dedicated software engineering for startups and growing businesses from Nagercoil. Our team focuses on clean architecture, transparent milestones, and reliable production delivery.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-xl p-6 space-y-3 bg-white border border-slate-200 text-slate-800 shadow-xs">
            <h3 className="text-lg font-semibold text-slate-900">What We Deliver</h3>
            <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-600">
              <li>Architecture scoping and technical roadmap aligned to your product goals</li>
              <li>Clean, maintainable full-stack implementation and API integrations</li>
              <li>Production deployment, testing, and ongoing engineering support</li>
            </ul>
          </div>
          <div className="rounded-xl p-6 space-y-3 bg-white border border-slate-200 text-slate-800 shadow-xs">
            <h3 className="text-lg font-semibold text-slate-900">Frequently Asked Questions</h3>
            <details className="border-b border-slate-200/70 pb-2 text-sm">
              <summary className="font-semibold cursor-pointer text-slate-900">How does 3dots approach software engineering?</summary>
              <p className="mt-2 text-slate-600">We start with technical discovery, define clear deliverables, and ship in iterative sprints with continuous code reviews.</p>
            </details>
            <details className="pb-1 text-sm">
              <summary className="font-semibold cursor-pointer text-slate-900">Can we work with the 3dots team in Nagercoil?</summary>
              <p className="mt-2 text-slate-600">Yes — visit our contact page to schedule a technical consultation with our Nagercoil engineering team.</p>
            </details>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 text-sm">
          <span className="text-slate-600">Updated 2026 &bull; 3dots</span>
          <a href="/contact" className="inline-flex items-center px-4 py-2 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700">
            Discuss Software Engineering with 3dots
          </a>
        </div>
      </div>
    </section>
  );
}
