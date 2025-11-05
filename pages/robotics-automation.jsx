export default function RoboticsAutomation() {
  const features = [
    { title: "Perception Pipelines", desc: "Robust vision and sensor fusion for object recognition and situational awareness." },
    { title: "Control & Motion", desc: "Precision control stacks adapted from simulation to real-world hardware." },
    { title: "Fleet Orchestration", desc: "Coordinate many agents with task scheduling, routing, and safety policies." },
    { title: "Human-Robot Interaction", desc: "Safety-first interfaces that enable intuitive collaboration between people and machines." },
  ];

  return (
    <div className="max-w-6xl mx-auto px-6 py-14">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold">Robotics & Automation</h1>
          <p className="text-slate-300 mt-4 max-w-xl">
            We combine perception, planning, and control into end-to-end robotics solutions that operate reliably in real-world conditions.
            From cobots on the factory floor to autonomous inspection drones, our emphasis is resilience and safety.
          </p>
          <div className="mt-6 flex gap-3">
            <a className="px-4 py-2 rounded-md btn-accent">Connect with Robotics Team</a>
            <a className="px-4 py-2 rounded-md border border-white/6">View Use Cases</a>
          </div>
        </div>

        <div>
          <div className="card h-64 flex items-center justify-center">
            <svg width="80" height="80" viewBox="0 0 24 24">
              <path d="M4 20h16" stroke="#13c2d7" strokeWidth="1.5"/>
              <path d="M12 2v11" stroke="#13c2d7" strokeWidth="1.5"/>
              <path d="M8 8h8" stroke="#13c2d7" strokeWidth="1.5"/>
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
        <h3 className="text-xl font-semibold">Deploy robotics safely</h3>
        <p className="text-slate-300 mt-2">Start with simulation-backed validation and iterate to field trials with our integration engineers.</p>
        <div className="mt-4">
          <a className="px-4 py-2 rounded-md btn-accent">Plan a Trial</a>
        </div>
      </section>
    </div>
  );
}