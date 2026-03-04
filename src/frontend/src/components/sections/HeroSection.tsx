import { Button } from "@/components/ui/button";
import { ArrowDown, CalendarDays, MapPin } from "lucide-react";

export default function HeroSection() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      data-ocid="hero.section"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="/assets/generated/hero-bg.dim_1920x600.jpg"
          alt=""
          className="w-full h-full object-cover"
          aria-hidden="true"
        />
        <div className="absolute inset-0 hero-overlay" />
        {/* Extra navy overlay for full-height coverage */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 30% 50%, rgba(37,99,235,0.18) 0%, transparent 65%), radial-gradient(ellipse at 70% 30%, rgba(99,102,241,0.12) 0%, transparent 60%)",
          }}
        />
      </div>

      {/* Decorative grid lines */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="animate-fade-in inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-sm font-medium">
          <span className="w-2 h-2 rounded-full bg-brand-blue-light animate-pulse" />
          Brussels, Belgium · 2026
        </div>

        {/* Title */}
        <h1 className="animate-fade-in-up delay-100 text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-[1.08] tracking-tight mb-4">
          Student
          <br />
          <span
            style={{
              background:
                "linear-gradient(135deg, #60a5fa 0%, #818cf8 50%, #38bdf8 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Innovation Summit
          </span>
        </h1>

        {/* Tagline */}
        <p className="animate-fade-in-up delay-200 text-lg sm:text-xl text-white/80 font-medium mb-2">
          Where Ideas Meet Opportunity
        </p>

        {/* Meta info */}
        <div className="animate-fade-in-up delay-300 flex flex-wrap items-center justify-center gap-4 mb-10 text-white/60 text-sm">
          <span className="flex items-center gap-1.5">
            <CalendarDays className="w-4 h-4" />
            Spring 2026 · Date TBD
          </span>
          <span className="w-1 h-1 rounded-full bg-white/30 hidden sm:block" />
          <span className="flex items-center gap-1.5">
            <MapPin className="w-4 h-4" />
            Brussels, Belgium
          </span>
        </div>

        {/* Description */}
        <p className="animate-fade-in-up delay-400 max-w-2xl mx-auto text-white/70 text-base sm:text-lg leading-relaxed mb-10">
          Open to all Belgian university and college students. Showcase your
          research, connect with innovators, and compete for recognition in
          Belgium's leading student innovation event.
        </p>

        {/* CTAs */}
        <div className="animate-fade-in-up delay-500 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            size="lg"
            onClick={() => scrollTo("register")}
            data-ocid="hero.primary_button"
            className="brand-gradient text-white font-semibold px-8 py-3 rounded-xl shadow-brand-glow hover:shadow-lg hover:scale-[1.03] active:scale-[0.98] transition-all duration-200 border-0"
          >
            Register Now
            <ArrowDown className="ml-2 w-4 h-4" />
          </Button>
          <button
            type="button"
            onClick={() => scrollTo("about")}
            className="text-white/75 hover:text-white text-sm font-medium underline-offset-4 hover:underline transition-colors"
          >
            Learn more about the event
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-1.5">
          <div className="w-1.5 h-3 bg-white/60 rounded-full" />
        </div>
      </div>
    </section>
  );
}
