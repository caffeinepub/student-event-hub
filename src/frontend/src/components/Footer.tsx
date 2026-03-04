import { Link } from "@tanstack/react-router";
import { Zap } from "lucide-react";
import { SiFacebook, SiInstagram, SiLinkedin, SiX } from "react-icons/si";

const socialLinks = [
  {
    icon: SiInstagram,
    href: "https://instagram.com",
    label: "Instagram",
  },
  {
    icon: SiLinkedin,
    href: "https://linkedin.com",
    label: "LinkedIn",
  },
  {
    icon: SiX,
    href: "https://x.com",
    label: "X (Twitter)",
  },
  {
    icon: SiFacebook,
    href: "https://facebook.com",
    label: "Facebook",
  },
];

const footerNavLinks = [
  { label: "About", sectionId: "about" },
  { label: "Why Participate", sectionId: "why" },
  { label: "Register", sectionId: "register" },
  { label: "Contact", sectionId: "contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  const handleSectionClick = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      data-ocid="footer.section"
      className="relative overflow-hidden"
      style={{ background: "oklch(0.1 0.025 265)" }}
    >
      {/* Top decoration */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, oklch(0.62 0.2 258 / 0.5), transparent)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 brand-gradient rounded-lg flex items-center justify-center shadow-brand-glow">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <span className="font-extrabold text-lg text-white tracking-tight">
                SIS<span style={{ color: "oklch(0.75 0.14 250)" }}>2026</span>
              </span>
            </div>
            <p
              className="text-sm leading-relaxed mb-4"
              style={{ color: "oklch(0.65 0.03 255)" }}
            >
              Student Innovation Summit — Belgium's premier event for student
              innovation, research, and entrepreneurship.
            </p>
            {/* Social links */}
            <div className="flex items-center gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-110"
                  style={{
                    background: "oklch(0.18 0.04 265)",
                    color: "oklch(0.65 0.03 255)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "oklch(0.52 0.19 258)";
                    e.currentTarget.style.color = "white";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "oklch(0.18 0.04 265)";
                    e.currentTarget.style.color = "oklch(0.65 0.03 255)";
                  }}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p
              className="text-xs font-bold uppercase tracking-widest mb-4"
              style={{ color: "oklch(0.52 0.19 258)" }}
            >
              Navigation
            </p>
            <ul className="space-y-3">
              {footerNavLinks.map(({ label, sectionId }) => (
                <li key={label}>
                  <button
                    type="button"
                    onClick={() => handleSectionClick(sectionId)}
                    className="text-sm text-left transition-colors hover:text-white w-full"
                    style={{ color: "oklch(0.65 0.03 255)" }}
                  >
                    {label}
                  </button>
                </li>
              ))}
              <li>
                <Link
                  to="/admin"
                  className="text-sm transition-colors hover:text-white"
                  style={{ color: "oklch(0.65 0.03 255)" }}
                >
                  Admin
                </Link>
              </li>
            </ul>
          </div>

          {/* GDPR + Contact */}
          <div>
            <p
              className="text-xs font-bold uppercase tracking-widest mb-4"
              style={{ color: "oklch(0.52 0.19 258)" }}
            >
              Legal & Privacy
            </p>
            <div
              className="text-xs leading-relaxed space-y-3"
              style={{ color: "oklch(0.55 0.025 255)" }}
            >
              <p>
                This website is GDPR-compliant. Personal data collected during
                registration is processed solely for event administration
                purposes and is not shared with third parties.
              </p>
              <p>
                You have the right to access, rectify, or request deletion of
                your data at any time. Contact us at{" "}
                <a
                  href="mailto:info@studentevents.be"
                  className="hover:text-white transition-colors underline underline-offset-2"
                  style={{ color: "oklch(0.65 0.08 250)" }}
                >
                  info@studentevents.be
                </a>
                .
              </p>
              <p>
                By registering, you consent to data processing as described in
                our registration form.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs"
          style={{
            borderTop: "1px solid oklch(0.22 0.035 265)",
            color: "oklch(0.45 0.02 255)",
          }}
        >
          <p>
            © {year} Student Innovation Summit Brussels. All rights reserved.
          </p>
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            Built with ♥ using{" "}
            <span
              className="font-semibold"
              style={{ color: "oklch(0.62 0.2 258)" }}
            >
              caffeine.ai
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
