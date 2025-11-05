export default function AIDrivenInsights() {
  const features = [
    {
      title: "Continuous Contextual Modeling",
      desc: "Real-time pipelines that update insights as new signals arrive — keeping decisions aligned with current trends.",
    },
    {
      title: "Explainable Intelligence",
      desc: "Transparent model outputs and provenance tracing so stakeholders can trust and act on predictions.",
    },
    {
      title: "Custom Knowledge Graphs",
      desc: "Domain-aware graphs that connect entities, events, and metrics for unified reasoning across datasets.",
    },
    {
      title: "Operational Dashboards",
      desc: "Interactive visualizations and alerts that translate model signals into operational workflows.",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-6 py-14">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold">AI-Driven Insights</h1>
          <p className="text-slate-300 mt-4 max-w-xl">
            Convert fragmented data into coherent narratives. Aether AI combines temporal analytics, entity linking, and uncertainty-aware modeling
            to surface actionable insights that business leaders can trust.
          </p>
          <div className="mt-6 flex gap-3">
            <a className="px-4 py-2 rounded-md btn-accent">Get Started</a>
            <a className="px-4 py-2 rounded-md border border-white/6">Request a Brief</a>
          </div>
        </div>

        <div>
          <div className="card h-64 flex items-center justify-center">
            <svg width="80" height="80" viewBox="0 0 24 24" fill="none">
              <path d="M3 12h18" stroke="#13c2d7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M12 3v18" stroke="#13c2d7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
      </div>

      <section className="mt-12">
        <h2 className="text-xl font-semibold">Core capabilities</h2>
        <p className="text-slate-400 mt-2">Practical features built for production — from feature stores to model observability.</p>

        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <div key={f.title} className="card p-5">
              <h4 className="font-semibold">{f.title}</h4>
              <p className="text-slate-400 mt-2 text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12 card p-8">
        <h3 className="text-xl font-semibold">Start unlocking insight-driven advantages</h3>
        <p className="text-slate-300 mt-2">Schedule a pilot to validate value within your data and operational context.</p>
        <div className="mt-4">
          <a className="px-4 py-2 rounded-md btn-accent">Contact Sales</a>
        </div>
      </section>
    </div>
  );
}