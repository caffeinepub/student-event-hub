import { Button } from "@/components/ui/button";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X, Zap } from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Why Participate", href: "#why" },
  { label: "Register", href: "#register" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const routerState = useRouterState();
  const isLanding = routerState.location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (sectionId: string) => {
    setMobileOpen(false);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-border"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 font-bold text-lg"
          data-ocid="nav.link"
        >
          <div className="w-8 h-8 brand-gradient rounded-lg flex items-center justify-center shadow-md">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <span
            className={`font-display font-extrabold tracking-tight transition-colors ${
              scrolled ? "text-foreground" : "text-white"
            }`}
          >
            SIS<span className="text-brand-blue-light">2026</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.label}>
              {isLanding ? (
                <button
                  type="button"
                  onClick={() => handleNavClick(link.href.slice(1))}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors hover:bg-white/10 ${
                    scrolled
                      ? "text-foreground hover:bg-accent hover:text-accent-foreground"
                      : "text-white/90 hover:text-white"
                  }`}
                  data-ocid="nav.link"
                >
                  {link.label}
                </button>
              ) : (
                <Link
                  to="/"
                  hash={link.href.slice(1)}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors hover:bg-white/10 ${
                    scrolled
                      ? "text-foreground hover:bg-accent hover:text-accent-foreground"
                      : "text-white/90 hover:text-white"
                  }`}
                  data-ocid="nav.link"
                >
                  {link.label}
                </Link>
              )}
            </li>
          ))}
          <li>
            <Link to="/admin">
              <Button
                variant="outline"
                size="sm"
                className={`ml-2 transition-all ${
                  scrolled
                    ? "border-primary/30 text-primary hover:bg-primary/5"
                    : "border-white/30 text-white hover:bg-white/10 bg-transparent"
                }`}
                data-ocid="nav.link"
              >
                Admin
              </Button>
            </Link>
          </li>
        </ul>

        {/* Mobile toggle */}
        <button
          type="button"
          className={`md:hidden p-2 rounded-md transition-colors ${
            scrolled ? "text-foreground" : "text-white"
          }`}
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white/98 backdrop-blur-xl border-b border-border shadow-lg">
          <ul className="px-4 py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.label}>
                {isLanding ? (
                  <button
                    type="button"
                    onClick={() => handleNavClick(link.href.slice(1))}
                    className="w-full text-left block px-4 py-3 rounded-lg text-sm font-medium text-foreground hover:bg-accent transition-colors"
                    data-ocid="nav.link"
                  >
                    {link.label}
                  </button>
                ) : (
                  <Link
                    to="/"
                    onClick={() => setMobileOpen(false)}
                    className="block px-4 py-3 rounded-lg text-sm font-medium text-foreground hover:bg-accent transition-colors"
                    data-ocid="nav.link"
                  >
                    {link.label}
                  </Link>
                )}
              </li>
            ))}
            <li className="pt-2">
              <Link to="/admin" onClick={() => setMobileOpen(false)}>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full border-primary/30 text-primary"
                  data-ocid="nav.link"
                >
                  Admin Dashboard
                </Button>
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
