import Link from "next/link";

export default function Footer() {
  const pages = [
    { href: "/", label: "Home" },
    { href: "/ai-driven-insights", label: "AI-Driven Insights" },
    { href: "/predictive-analytics", label: "Predictive Analytics" },
    { href: "/robotics-automation", label: "Robotics & Automation" },
    { href: "/smart-city-solutions", label: "Smart City Solutions" },
    { href: "/sustainable-technology", label: "Sustainable Technology" },
    { href: "/#contact", label: "Contact" },
  ];

  return (
    <footer className="mt-16 border-t border-white/6">
      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-md bg-gradient-to-br from-teal-300 to-cyan-400" />
            <span className="text-white font-semibold">Aether AI</span>
          </div>
          <p className="text-slate-400 text-sm max-w-xs">
            Innovating the future with intelligent solutions that empower organizations to act with speed and foresight.
          </p>
        </div>

        <div className="flex gap-8">
          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Solutions</h4>
            <ul className="text-slate-400 text-sm space-y-2">
              <li>Predictive Systems</li>
              <li>Automation & Agents</li>
              <li>Computer Vision</li>
              <li>NLP & Assistants</li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Company</h4>
            <ul className="text-slate-400 text-sm space-y-2">
              <li>About Us</li>
              <li>Careers</li>
              <li>Contact</li>
              <li>Legal</li>
            </ul>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-white mb-3">Quick Links</h4>
          <div className="flex flex-col gap-2">
            {pages.map((p) => (
              <Link key={p.href} href={p.href} className="text-slate-400 text-sm hover:text-white">
                {p.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 pb-8 text-center text-slate-500 text-sm">
        © {new Date().getFullYear()} Aether AI. All rights reserved.
      </div>
    </footer>
  );
}