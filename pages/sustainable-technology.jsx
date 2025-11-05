export default function SustainableTechnology() {
  const features = [
    { title: "Energy Optimization", desc: "AI-driven control strategies that cut energy use while maintaining service levels." },
    { title: "Carbon Accounting", desc: "Automated, auditable measurements to accelerate reduction roadmaps and compliance." },
    { title: "Circular Operations", desc: "Intelligent routing and reuse strategies for materials and logistics." },
    { title: "Nature-Informed Models", desc: "Integrate ecological constraints into planning to reduce environmental impact." },
  ];

  return (
    <div className="max-w-6xl mx-auto px-6 py-14">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold">Sustainable Technology</h1>
          <p className="text-slate-300 mt-4 max-w-xl">
            We apply AI to sustainability challenges — lowering carbon intensity, optimizing resource flows, and enabling circular business models
            that are both profitable and planet-positive.
          </p>
          <div className="mt-6 flex gap-3">
            <a className="px-4 py-2 rounded-md btn-accent">Request Sustainability Brief</a>
            <a className="px-4 py-2 rounded-md border border-white/6">Learn More</a>
          </div>
        </div>

        <div>
          <div className="card h-64 flex items-center justify-center">
            <svg width="90" height="90" viewBox="0 0 24 24">
              <path d="M12 2v20" stroke="#13c2d7" strokeWidth="1.5"/>
              <path d="M3 12h18" stroke="#13c2d7" strokeWidth="1.5"/>
              <path d="M6 8h12" stroke="#13c2d7" strokeWidth="1.5"/>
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
        <h3 className="text-xl font-semibold">Measure, reduce, and verify</h3>
        <p className="text-slate-300 mt-2">We help embed sustainability into core operations with measurable KPIs and continuous optimization loops.</p>
        <div className="mt-4">
          <a className="px-4 py-2 rounded-md btn-accent">Engage Our Team</a>
        </div>
      </section>
    </div>
  );
}