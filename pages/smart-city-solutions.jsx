export default function SmartCitySolutions() {
  const features = [
    { title: "Traffic & Flow Optimization", desc: "Adaptive routing and signal timing to reduce congestion and emissions." },
    { title: "Public Safety Analytics", desc: "Privacy-first monitoring that helps allocate emergency resources where they matter most." },
    { title: "Environmental Sensing", desc: "Distributed telemetry and modeling for air quality, noise, and energy use." },
    { title: "Urban Digital Twins", desc: "Representative models of city systems for scenario planning and resilience testing." },
  ];

  return (
    <div className="max-w-6xl mx-auto px-6 py-14">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold">Smart City Solutions</h1>
          <p className="text-slate-300 mt-4 max-w-xl">
            We help cities use data ethically and effectively — improving mobility, safety, and sustainability while protecting citizen privacy.
            Our systems are designed for scale and cross-agency collaboration.
          </p>
          <div className="mt-6 flex gap-3">
            <a className="px-4 py-2 rounded-md btn-accent">Talk to Urban Team</a>
            <a className="px-4 py-2 rounded-md border border-white/6">Read Case Studies</a>
          </div>
        </div>

        <div>
          <div className="card h-64 flex items-center justify-center">
            <svg width="90" height="90" viewBox="0 0 24 24">
              <path d="M3 12h18" stroke="#13c2d7" strokeWidth="1.5"/>
              <path d="M7 6v12" stroke="#13c2d7" strokeWidth="1.5"/>
              <path d="M17 8v8" stroke="#13c2d7" strokeWidth="1.5"/>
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
        <h3 className="text-xl font-semibold">Build resilient urban services</h3>
        <p className="text-slate-300 mt-2">Collaborate with our planners and data scientists to pilot outcomes that improve daily life for residents.</p>
        <div className="mt-4">
          <a className="px-4 py-2 rounded-md btn-accent">Start a Partnership</a>
        </div>
      </section>
    </div>
  );
}