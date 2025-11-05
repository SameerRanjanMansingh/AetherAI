export default function PredictiveAnalytics() {
  const features = [
    { title: "Demand Forecasting", desc: "High-resolution forecasts to optimize inventory, staffing, and procurement." },
    { title: "Churn Risk Modeling", desc: "Identify at-risk customers and the intervention strategies most likely to retain them." },
    { title: "Anomaly Detection", desc: "Automated monitoring that surfaces rare events and operational deviations." },
    { title: "Scenario Simulation", desc: "What-if engines that help leaders evaluate trade-offs and contingencies." },
  ];

  return (
    <div className="max-w-6xl mx-auto px-6 py-14">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold">Predictive Analytics</h1>
          <p className="text-slate-300 mt-4 max-w-xl">
            Anticipate future states with calibrated models that blend time-series architectures, causal adjustments, and human-in-the-loop validation.
            We deliver forecasts you can operationalize.
          </p>
          <div className="mt-6 flex gap-3">
            <a className="px-4 py-2 rounded-md btn-accent">Request Forecast</a>
            <a className="px-4 py-2 rounded-md border border-white/6">Read Documentation</a>
          </div>
        </div>

        <div>
          <div className="card h-64 flex items-center justify-center">
            <svg width="90" height="90" viewBox="0 0 24 24">
              <path d="M3 12h18" stroke="#13c2d7" strokeWidth="1.5" strokeLinecap="round"/>
              <path d="M6 8v8" stroke="#13c2d7" strokeWidth="1.5" strokeLinecap="round"/>
              <path d="M18 6v12" stroke="#13c2d7" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
        </div>
      </div>

      <section className="mt-12">
        <div className="grid sm:grid-cols-2 gap-6">
          {features.map((f) => (
            <div key={f.title} className="card p-5">
              <h4 className="font-semibold">{f.title}</h4>
              <p className="text-slate-400 mt-2 text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12 card p-8">
        <h3 className="text-xl font-semibold">Pilot predictive workflows</h3>
        <p className="text-slate-300 mt-2">Work with our data scientists to build a pilot tailored to your KPIs and deployment constraints.</p>
        <div className="mt-4">
          <a className="px-4 py-2 rounded-md btn-accent">Start a Pilot</a>
        </div>
      </section>
    </div>
  );
}