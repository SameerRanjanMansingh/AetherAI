import Link from "next/link";

export default function Home() {
  const pages = [
    { href: "/ai-driven-insights", title: "AI-Driven Insights", desc: "Turn raw data into strategic intelligence through continuous modeling and adaptive reasoning." },
    { href: "/predictive-analytics", title: "Predictive Analytics", desc: "Anticipate trends, mitigate risk, and optimize outcomes with high-fidelity forecasting." },
    { href: "/robotics-automation", title: "Robotics & Automation", desc: "Bridge physical and digital systems using intelligent control and perception layers." },
    { href: "/smart-city-solutions", title: "Smart City Solutions", desc: "Design resilient, efficient urban systems powered by real-time intelligence." },
    { href: "/sustainable-technology", title: "Sustainable Technology", desc: "Apply AI to accelerate decarbonization, circularity, and resource efficiency." },
  ];

  return (
    <div className="max-w-6xl mx-auto px-6 py-14">
      <header className="grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">Aether AI — Intelligent systems for the next industrial wave</h1>
          <p className="mt-4 text-slate-300 max-w-lg">
            We craft production-ready AI solutions that empower organizations to predict, automate, and scale.
            Explore practice areas and request a demo to see how Aether AI can accelerate your roadmap.
          </p>
          <div className="mt-6 flex gap-3">
            <a href="#services" className="px-4 py-2 rounded-md btn-accent font-medium">Explore Services</a>
            <Link href="/#contact" className="px-4 py-2 rounded-md border border-white/6 text-sm">Contact Sales</Link>
          </div>
        </div>

        <div className="hidden md:block">
          <div className="card p-10 h-64 flex items-center justify-center bg-gradient-hero">
            <div className="text-center">
              <svg width="120" height="120" viewBox="0 0 24 24" className="mx-auto mb-4 opacity-80">
                <path d="M12 2v20M2 12h20" stroke="#13c2d7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <p className="text-slate-300 max-w-xs">Unified platform for models, pipelines, and human-centered integrations.</p>
            </div>
          </div>
        </div>
      </header>

      <section id="services" className="mt-12">
        <h2 className="text-2xl font-semibold">Practice areas</h2>
        <p className="text-slate-400 mt-2 max-w-2xl">Explore focused domains where we merge advanced ML research with pragmatic engineering.</p>

        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {pages.map((p) => (
            <Link
              key={p.href}
              href={p.href}
              className="card p-6 hover:scale-[1.01] transition-transform"
            >
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <p className="text-slate-400 mt-2">{p.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      <section id="contact" className="mt-14">
        <div className="card p-8">
          <h3 className="text-xl font-semibold">Ready to transform your business?</h3>
          <p className="text-slate-300 mt-2 max-w-2xl">Book a free consultation with our engineers and AI strategists to scope an actionable plan aligned with your objectives.</p>
          <div className="mt-4">
            <a href="#request" className="px-4 py-2 rounded-md btn-accent">Request a Demo</a>
          </div>
        </div>
      </section>
    </div>
  );
}