import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Award, Globe, Users } from "lucide-react";

const highlights = [
  {
    icon: Users,
    value: "500+",
    label: "Expected Participants",
  },
  {
    icon: Globe,
    value: "30+",
    label: "Universities Represented",
  },
  {
    icon: Award,
    value: "10+",
    label: "Awards & Prizes",
  },
];

export default function AboutSection() {
  const sectionRef = useScrollReveal<HTMLElement>("visible");
  const statsRef = useScrollReveal<HTMLDivElement>("visible");

  return (
    <section
      id="about"
      data-ocid="about.section"
      ref={sectionRef}
      className="section-reveal py-24 sm:py-32 bg-background"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text content */}
          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-brand-blue mb-4 bg-primary/8 px-3 py-1.5 rounded-full">
              About the Event
            </span>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-foreground leading-tight tracking-tight mb-6">
              Belgium's Premier
              <br />
              <span className="text-brand-blue">Student Innovation</span>
              <br />
              Platform
            </h2>
            <div className="space-y-4 text-muted-foreground text-base leading-relaxed">
              <p>
                The{" "}
                <strong className="text-foreground font-semibold">
                  Student Innovation Summit
                </strong>{" "}
                is Belgium's flagship event for students passionate about
                technology, sustainability, entrepreneurship, and creative
                problem-solving. Held annually in Brussels, it brings together
                the brightest minds from universities and colleges across the
                country.
              </p>
              <p>
                Whether you're an engineering student with a groundbreaking
                prototype, a design student crafting tomorrow's interfaces, or a
                business student with a vision to disrupt industries — this is
                your stage. Present your project to an audience of peers,
                mentors, industry professionals, and potential investors.
              </p>
              <p>
                Beyond the competition, the summit is a vibrant two-day
                experience featuring keynote speeches from leading innovators,
                hands-on workshops, networking sessions, and a career fair
                connecting you directly with Belgium's top employers and
                startups.
              </p>
            </div>
          </div>

          {/* Stats card */}
          <div ref={statsRef} className="section-reveal">
            <div className="relative">
              {/* Background decoration */}
              <div
                className="absolute -inset-4 rounded-3xl opacity-50"
                style={{
                  background:
                    "radial-gradient(ellipse at center, oklch(0.52 0.19 258 / 0.08) 0%, transparent 70%)",
                }}
              />

              <div className="relative grid gap-4">
                {highlights.map(({ icon: Icon, value, label }) => (
                  <div
                    key={label}
                    className="flex items-center gap-6 p-6 bg-card rounded-2xl border border-border shadow-card hover:shadow-card-hover transition-all duration-300 group"
                  >
                    <div className="w-14 h-14 rounded-xl brand-gradient flex items-center justify-center flex-shrink-0 shadow-md group-hover:shadow-brand-glow transition-shadow">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="text-3xl font-extrabold text-foreground tracking-tight">
                        {value}
                      </div>
                      <div className="text-sm text-muted-foreground font-medium mt-0.5">
                        {label}
                      </div>
                    </div>
                  </div>
                ))}

                {/* Floating decoration */}
                <div className="absolute -top-6 -right-6 w-24 h-24 brand-gradient rounded-2xl opacity-10 rotate-12" />
                <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-primary/10 rounded-xl rotate-6" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
