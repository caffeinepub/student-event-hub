import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Clock, Mail, MapPin, MessageCircle } from "lucide-react";

const contactDetails = [
  {
    icon: Mail,
    label: "Email Us",
    value: "info@studentevents.be",
    href: "mailto:info@studentevents.be",
    description: "We respond within 24 hours on weekdays.",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Brussels, Belgium",
    href: "https://maps.google.com/?q=Brussels,Belgium",
    description: "Event venue details announced after registration.",
  },
  {
    icon: Clock,
    label: "Registration Open",
    value: "Now through Spring 2026",
    href: undefined,
    description: "Early registrations receive priority placement.",
  },
  {
    icon: MessageCircle,
    label: "Questions?",
    value: "Join our Discord community",
    href: "#",
    description: "Connect with other participants and get updates.",
  },
];

export default function ContactSection() {
  const sectionRef = useScrollReveal<HTMLElement>("visible");

  return (
    <section
      id="contact"
      data-ocid="contact.section"
      ref={sectionRef}
      className="section-reveal py-24 sm:py-32 bg-background"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: text */}
          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-brand-blue mb-4 bg-primary/8 px-3 py-1.5 rounded-full">
              Contact
            </span>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-foreground leading-tight tracking-tight mb-6">
              Get in Touch
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Have questions about the Student Innovation Summit? We're here to
              help. Reach out via email or follow us on social media for the
              latest updates.
            </p>

            {/* Feature: GDPR note */}
            <div className="flex items-start gap-3 p-4 rounded-xl bg-brand-surface border border-border">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="w-4 h-4 text-primary"
                  stroke="currentColor"
                  strokeWidth="2"
                  role="img"
                  aria-label="GDPR Shield"
                >
                  <title>GDPR Shield</title>
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">
                  GDPR Compliant
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  This event and its registration process fully comply with EU
                  General Data Protection Regulation. Your data is safe.
                </p>
              </div>
            </div>
          </div>

          {/* Right: contact cards */}
          <div className="grid sm:grid-cols-2 gap-4">
            {contactDetails.map(
              ({ icon: Icon, label, value, href, description }) => (
                <div
                  key={label}
                  className="group bg-card rounded-2xl border border-border p-6 shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-xl brand-gradient flex items-center justify-center mb-4 shadow-sm group-hover:shadow-brand-glow transition-shadow">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1">
                    {label}
                  </p>
                  {href ? (
                    <a
                      href={href}
                      className="text-sm font-semibold text-brand-blue hover:text-brand-blue-dark underline-offset-2 hover:underline transition-colors block mb-2"
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="text-sm font-semibold text-foreground mb-2">
                      {value}
                    </p>
                  )}
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {description}
                  </p>
                </div>
              ),
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
