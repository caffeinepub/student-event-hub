import { useScrollRevealGroup } from "@/hooks/useScrollReveal";
import { Briefcase, Network, Presentation, Trophy } from "lucide-react";

const benefits = [
  {
    icon: Presentation,
    title: "Showcase Your Work",
    description:
      "Present your project to industry experts, investors, and peers. Get real feedback that shapes your future career and builds your confidence as an innovator.",
    color: "from-blue-500 to-blue-700",
    accentBg: "bg-blue-50",
    accentText: "text-blue-600",
  },
  {
    icon: Network,
    title: "Connect with Peers",
    description:
      "Build lasting relationships with like-minded students from across Belgium. Collaborate, share ideas, and form the teams that will power tomorrow's startups.",
    color: "from-indigo-500 to-indigo-700",
    accentBg: "bg-indigo-50",
    accentText: "text-indigo-600",
  },
  {
    icon: Trophy,
    title: "Win Recognition",
    description:
      "Compete for prestigious awards, scholarships, and internship placements. Top projects gain media coverage and opportunities to pitch to Belgian venture funds.",
    color: "from-violet-500 to-violet-700",
    accentBg: "bg-violet-50",
    accentText: "text-violet-600",
  },
  {
    icon: Briefcase,
    title: "Build Your Portfolio",
    description:
      "Every participant receives a certificate of participation. Winners get featured on the official Summit website — a powerful addition to any CV or LinkedIn profile.",
    color: "from-sky-500 to-sky-700",
    accentBg: "bg-sky-50",
    accentText: "text-sky-600",
  },
];

export default function WhySection() {
  const containerRef = useScrollRevealGroup<HTMLDivElement>(
    ".benefit-card",
    "visible",
    0.05,
    120,
  );

  return (
    <section
      id="why"
      data-ocid="why.section"
      className="py-24 sm:py-32"
      style={{
        background:
          "linear-gradient(180deg, oklch(0.94 0.015 250) 0%, oklch(0.985 0.002 250) 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-brand-blue mb-4 bg-primary/8 px-3 py-1.5 rounded-full">
            Why Participate
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-foreground leading-tight tracking-tight mb-4">
            Four Reasons to Join
            <br />
            <span className="text-brand-blue">the Summit</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            This isn't just another student event — it's a launchpad for your
            future.
          </p>
        </div>

        {/* Cards grid */}
        <div
          ref={containerRef}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {benefits.map(({ icon: Icon, title, description, color }) => (
            <div
              key={title}
              className="benefit-card card-reveal group relative bg-card rounded-2xl border border-border p-7 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 overflow-hidden"
            >
              {/* Subtle corner glow */}
              <div
                className={`absolute top-0 right-0 w-32 h-32 rounded-bl-[80px] bg-gradient-to-br ${color} opacity-[0.06] group-hover:opacity-[0.1] transition-opacity`}
              />

              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-5 shadow-md group-hover:shadow-brand-glow transition-shadow`}
              >
                <Icon className="w-5 h-5 text-white" />
              </div>

              <h3 className="text-lg font-bold text-foreground mb-3 leading-snug">
                {title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
