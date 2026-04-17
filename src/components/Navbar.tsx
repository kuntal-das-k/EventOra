import { useState, useEffect } from "react";
import { Zap, Menu, X, ChevronDown } from "lucide-react";

interface NavbarProps {
  currentPage?: string;
  onNavigate?: (page: string) => void;
}

export default function Navbar({
  currentPage = "landing",
  onNavigate = () => {},
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Features", href: "#features" },
    { label: "How it works", href: "#how-it-works" },
    { label: "Pricing", href: "#pricing" },
  ];

  const dashLinks = [
    { label: "Attendee", page: "attendee" },
    { label: "Organizer", page: "organizer" },
    { label: "Sponsor", page: "sponsor" },
  ];

  return (
    <nav
      data-cmp="Navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass-navbar shadow-navbar" : "bg-transparent"
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => onNavigate("landing")}
          className="flex items-center gap-2 group btn-press"
        >
          <div className="w-8 h-8 rounded-xl bg-gradient-primary flex items-center justify-center shadow-custom group-hover:scale-105 transition-transform duration-200">
            <Zap className="w-4 h-4 text-primary-foreground" strokeWidth={2.5} />
          </div>
          <span className="text-lg font-bold tracking-tight text-foreground">
            Event<span className="text-gradient-primary">Ora</span>
          </span>
        </button>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {currentPage === "landing" &&
            navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground rounded-lg hover:bg-muted transition-all duration-150"
              >
                {link.label}
              </a>
            ))}

          {/* Dashboards dropdown */}
          <div className="relative group ml-1">
            <button className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground rounded-lg hover:bg-muted transition-all duration-150">
              Dashboards
              <ChevronDown className="w-3.5 h-3.5 group-hover:rotate-180 transition-transform duration-200" />
            </button>
            <div className="absolute top-full left-0 mt-2 w-44 bg-card rounded-2xl shadow-modal border border-border opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 translate-y-1 group-hover:translate-y-0 overflow-hidden">
              {dashLinks.map((d) => (
                <button
                  key={d.page}
                  onClick={() => onNavigate(d.page)}
                  className={`w-full text-left px-4 py-3 text-sm font-medium transition-colors duration-150 ${
                    currentPage === d.page
                      ? "bg-secondary text-secondary-foreground"
                      : "text-foreground hover:bg-muted"
                  }`}
                >
                  {d.label} Dashboard
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <button className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-150">
            Sign in
          </button>
          <button
            onClick={() => onNavigate("attendee")}
            className="px-5 py-2 text-sm font-semibold bg-gradient-primary text-primary-foreground rounded-xl shadow-custom hover:scale-105 hover:opacity-90 transition-all duration-200 btn-press"
          >
            Get started
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 rounded-lg hover:bg-muted transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? (
            <X className="w-5 h-5 text-foreground" />
          ) : (
            <Menu className="w-5 h-5 text-foreground" />
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden glass-navbar border-t border-border px-6 py-4 flex flex-col gap-2 animate-fadeIn">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 text-sm font-medium text-foreground hover:bg-muted rounded-lg transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="h-px bg-border my-1" />
          {dashLinks.map((d) => (
            <button
              key={d.page}
              onClick={() => { onNavigate(d.page); setMobileOpen(false); }}
              className="px-3 py-2.5 text-sm font-medium text-foreground hover:bg-muted rounded-lg transition-colors text-left"
            >
              {d.label} Dashboard
            </button>
          ))}
          <div className="h-px bg-border my-1" />
          <button
            onClick={() => { onNavigate("attendee"); setMobileOpen(false); }}
            className="px-4 py-2.5 text-sm font-semibold bg-gradient-primary text-primary-foreground rounded-xl text-center"
          >
            Get started
          </button>
        </div>
      )}
    </nav>
  );
}
