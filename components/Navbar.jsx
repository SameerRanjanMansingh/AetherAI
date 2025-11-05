import Link from "next/link";

export default function Navbar() {
  const links = [
    { href: "/", label: "Home" },
    { href: "/ai-driven-insights", label: "AI-Driven Insights" },
    { href: "/predictive-analytics", label: "Predictive Analytics" },
    { href: "/robotics-automation", label: "Robotics & Automation" },
    { href: "/smart-city-solutions", label: "Smart City Solutions" },
    { href: "/sustainable-technology", label: "Sustainable Technology" },
    { href: "/#contact", label: "Contact" },
  ];

  return (
    <nav className="w-full border-b border-white/6">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-md bg-gradient-to-br from-teal-300 to-cyan-400 flex items-center justify-center">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M3 12h18" stroke="#04202a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M12 3v18" stroke="#04202a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span className="text-white font-semibold">Aether AI</span>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm text-slate-300 hover:text-white"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/#contact"
            className="ml-2 px-4 py-1.5 rounded-md btn-accent text-sm font-medium"
          >
            Request a Demo
          </Link>
        </div>

        <div className="md:hidden">
          <Link href="/#contact" className="px-3 py-1 rounded-md bg-teal-500 text-black text-sm">
            Demo
          </Link>
        </div>
      </div>
    </nav>
  );
}