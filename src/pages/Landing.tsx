import { useState, useEffect, useRef } from "react";
import {
  ArrowRight,
  Users,
  Calendar,
  TrendingUp,
  Star,
  CheckCircle,
  Zap,
  Globe,
  Shield,
  ChevronLeft,
  ChevronRight,
  BarChart3,
  Handshake,
  Ticket,
  Search,
  Sparkles,
  Play,
} from "lucide-react";

interface LandingProps {
  onNavigate?: (page: string) => void;
}

const useInView = (threshold = 0.15) => {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); observer.disconnect(); } },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
};

export default function Landing({ onNavigate = () => {} }: LandingProps) {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const featuresSection = useInView();
  const stepsSection = useInView();
  const statsSection = useInView();
  const testimonialsSection = useInView();

  const features = [
    {
      icon: Ticket,
      title: "For Attendees",
      desc: "Discover and register for events that matter to you. Get personalized recommendations and never miss an event again.",
      items: ["Smart event discovery", "One-click registration", "Digital ticket wallet", "Event reminders"],
      gradient: "from-indigo-500/10 to-violet-400/10",
      iconBg: "bg-secondary",
    },
    {
      icon: Calendar,
      title: "For Organizers",
      desc: "Create, manage, and grow your events with powerful tools. From micro-meetups to large conferences.",
      items: ["Multi-step event creation", "Attendee management", "Real-time analytics", "Sponsor matching"],
      gradient: "from-sky-400/10 to-indigo-400/10",
      iconBg: "bg-accent",
    },
    {
      icon: Handshake,
      title: "For Sponsors",
      desc: "Connect with events that align with your brand values. Track ROI and build lasting partnerships.",
      items: ["Smart event matching", "Proposal system", "Brand exposure tracking", "ROI analytics"],
      gradient: "from-violet-400/10 to-purple-400/10",
      iconBg: "bg-secondary",
    },
  ];

  const steps = [
    { step: "01", title: "Create your profile", desc: "Set up your account as an attendee, organizer, or sponsor in under 2 minutes.", icon: Users },
    { step: "02", title: "Discover events", desc: "Browse thousands of events filtered by location, category, and date.", icon: Search },
    { step: "03", title: "Connect & register", desc: "Register for events or connect with sponsors seamlessly on our platform.", icon: Zap },
    { step: "04", title: "Track & grow", desc: "Monitor your event performance, sponsorships, and audience growth in real-time.", icon: BarChart3 },
  ];

  const stats = [
    { value: "500+", label: "Events hosted", icon: Calendar },
    { value: "200+", label: "Active sponsors", icon: Handshake },
    { value: "50K+", label: "Happy attendees", icon: Users },
    { value: "98%", label: "Satisfaction rate", icon: Star },
  ];

  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Event Director",
      company: "TechConf Inc.",
      avatar: "SC",
      text: `EventOra transformed how we run our annual tech summit. We found 12 new sponsors within a week and registration went up 40%. The platform is simply brilliant.`,
    },
    {
      name: "Marcus Rodriguez",
      role: "Marketing Manager",
      company: "Nexus Corp",
      avatar: "MR",
      text: `As a sponsor, we used to struggle finding events that matched our audience. EventOra's matching algorithm is spot-on. Our ROI has been exceptional.`,
    },
    {
      name: "Priya Patel",
      role: "Conference Attendee",
      company: "Freelance Designer",
      avatar: "PP",
      text: `I've attended 8 events through EventOra this year. The discovery experience is incredible — it feels like it knows exactly what I'm looking for.`,
    },
  ];

  return (
    <div data-cmp="Landing" className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative pt-28 pb-20 overflow-hidden">
        {/* Background blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div
            className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full opacity-30 animate-blob"
            style={{ background: `radial-gradient(circle, rgba(79,70,229,0.12) 0%, transparent 70%)` }}
          />
          <div
            className="absolute -bottom-16 -left-32 w-[500px] h-[500px] rounded-full opacity-20 animate-blob delay-400"
            style={{ background: `radial-gradient(circle, rgba(139,92,246,0.12) 0%, transparent 70%)` }}
          />
        </div>

        <div className="max-w-[1440px] mx-auto px-8 relative">
          <div className="flex items-center gap-16">
            {/* Left */}
            <div className="flex-1 max-w-[600px]">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border text-xs font-semibold text-secondary-foreground mb-6 animate-fadeInUp">
                <Sparkles className="w-3.5 h-3.5 text-primary" />
                The future of event sponsorship is here
              </div>
              <h1 className="text-6xl font-bold leading-[1.08] tracking-tight text-foreground mb-6 animate-fadeInUp delay-100">
                Connect Events
                <br />
                <span className="text-gradient-primary">with the Right</span>
                <br />
                Sponsors
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8 animate-fadeInUp delay-200 max-w-[480px]">
                EventOra is the all-in-one platform that bridges event organizers, sponsors, and attendees — making every event more impactful.
              </p>
              <div className="flex items-center gap-4 animate-fadeInUp delay-300">
                <button
                  onClick={() => onNavigate("attendee")}
                  className="px-7 py-3.5 rounded-2xl font-semibold text-sm bg-gradient-primary text-primary-foreground shadow-custom hover:scale-105 hover:opacity-95 transition-all duration-200 flex items-center gap-2 btn-press"
                >
                  Explore Events
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onNavigate("organizer")}
                  className="px-7 py-3.5 rounded-2xl font-semibold text-sm border border-border text-foreground hover:bg-muted hover:border-primary/30 transition-all duration-200 flex items-center gap-2 btn-press"
                >
                  <Play className="w-4 h-4 text-primary" />
                  Create Event
                </button>
              </div>
              <div className="flex items-center gap-6 mt-10 animate-fadeInUp delay-400">
                <div className="flex -space-x-2">
                  {["A", "B", "C", "D"].map((l, i) => (
                    <div
                      key={l}
                      className="w-8 h-8 rounded-full bg-gradient-primary border-2 border-card flex items-center justify-center text-xs font-bold text-primary-foreground"
                      style={{ zIndex: 4 - i }}
                    >
                      {l}
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    {[0,1,2,3,4].map((i) => (
                      <Star key={i} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">Trusted by 50K+ users</p>
                </div>
              </div>
            </div>

            {/* Right — UI mockup */}
            <div className="flex-1 relative animate-slideInRight delay-200 hidden lg:block">
              <div className="relative">
                {/* Main card */}
                <div className="bg-card rounded-3xl border border-border shadow-modal p-6 ml-8 animate-float">
                  <div className="flex items-center justify-between mb-5">
                    <div>
                      <p className="text-xs text-muted-foreground font-medium">This Week</p>
                      <p className="text-2xl font-bold text-foreground mt-0.5">24 Events</p>
                    </div>
                    <div className="w-10 h-10 rounded-2xl bg-secondary flex items-center justify-center">
                      <Calendar className="w-5 h-5 text-primary" />
                    </div>
                  </div>
                  {/* Mini chart bars */}
                  <div className="flex items-end gap-1.5 h-16 mb-4">
                    {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
                      <div
                        key={i}
                        className={`flex-1 rounded-t-lg transition-all duration-300 ${i === 5 ? "bg-gradient-primary" : "bg-secondary"}`}
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                  <div className="flex justify-between text-[10px] text-muted-foreground">
                    {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
                      <span key={d}>{d}</span>
                    ))}
                  </div>
                </div>

                {/* Floating stat cards */}
                <div className="absolute -top-6 -left-4 bg-card rounded-2xl border border-border shadow-card p-4 animate-float delay-200">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-accent flex items-center justify-center">
                      <TrendingUp className="w-4.5 h-4.5 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">New sponsors</p>
                      <p className="text-sm font-bold text-foreground">+18 this week</p>
                    </div>
                  </div>
                </div>

                <div className="absolute -bottom-4 right-0 bg-card rounded-2xl border border-border shadow-card p-4 animate-float delay-400">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-secondary flex items-center justify-center">
                      <CheckCircle className="w-4.5 h-4.5 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Registrations</p>
                      <p className="text-sm font-bold text-foreground">1,240 today</p>
                    </div>
                  </div>
                </div>

                <div className="absolute top-1/2 -right-8 -translate-y-1/2 bg-card rounded-2xl border border-border shadow-card p-3 animate-float delay-300">
                  <div className="flex items-center gap-2 mb-2">
                    <Globe className="w-3.5 h-3.5 text-primary" />
                    <p className="text-xs font-semibold text-foreground">Global reach</p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {["🇺🇸", "🇬🇧", "🇩🇪", "🇯🇵"].map((flag) => (
                      <span key={flag} className="text-sm">{flag}</span>
                    ))}
                    <span className="text-xs text-muted-foreground">+12</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 bg-muted/30">
        <div
          ref={featuresSection.ref}
          className="max-w-[1440px] mx-auto px-8"
        >
          <div className={`text-center mb-14 ${featuresSection.inView ? "animate-fadeInUp" : "opacity-0"}`}>
            <span className="text-xs font-semibold text-primary uppercase tracking-widest">For everyone</span>
            <h2 className="text-4xl font-bold text-foreground mt-3 mb-4">Built for every role</h2>
            <p className="text-muted-foreground text-base max-w-xl mx-auto">
              Whether you're attending, organizing, or sponsoring — EventOra has the tools you need.
            </p>
          </div>

          <div className="flex gap-6">
            {features.map((f, i) => {
              const Icon = f.icon;
              const delayClass = i === 0 ? "" : i === 1 ? "delay-200" : "delay-400";
              return (
                <div
                  key={f.title}
                  className={`flex-1 bg-card rounded-3xl border border-border shadow-card p-8 hover:shadow-card-hover transition-card hover-lift ${featuresSection.inView ? `animate-fadeInUp ${delayClass}` : "opacity-0"}`}
                >
                  <div className={`w-12 h-12 rounded-2xl ${f.iconBg} flex items-center justify-center mb-5`}>
                    <Icon className="w-6 h-6 text-primary" strokeWidth={2} />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">{f.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-5">{f.desc}</p>
                  <ul className="flex flex-col gap-2.5">
                    {f.items.map((item) => (
                      <li key={item} className="flex items-center gap-2.5 text-sm text-foreground">
                        <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={() => onNavigate(
                      f.title.includes("Attendee") ? "attendee" :
                      f.title.includes("Organizer") ? "organizer" : "sponsor"
                    )}
                    className="mt-6 flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all duration-150"
                  >
                    Explore dashboard <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-24">
        <div ref={stepsSection.ref} className="max-w-[1440px] mx-auto px-8">
          <div className={`text-center mb-14 ${stepsSection.inView ? "animate-fadeInUp" : "opacity-0"}`}>
            <span className="text-xs font-semibold text-primary uppercase tracking-widest">Simple process</span>
            <h2 className="text-4xl font-bold text-foreground mt-3 mb-4">How it works</h2>
            <p className="text-muted-foreground text-base max-w-xl mx-auto">
              Get started in minutes and start connecting with your community.
            </p>
          </div>

          <div className="flex gap-8 relative">
            {/* Connector line */}
            <div className="absolute top-10 left-[12.5%] right-[12.5%] h-px border-t border-dashed border-border hidden lg:block" />

            {steps.map((step, i) => {
              const Icon = step.icon;
              const delayClass = i === 0 ? "" : i === 1 ? "delay-100" : i === 2 ? "delay-200" : "delay-300";
              return (
                <div
                  key={step.step}
                  className={`flex-1 flex flex-col items-center text-center ${stepsSection.inView ? `animate-fadeInUp ${delayClass}` : "opacity-0"}`}
                >
                  <div className="relative mb-6">
                    <div className="w-20 h-20 rounded-3xl bg-card border border-border shadow-card flex items-center justify-center">
                      <Icon className="w-8 h-8 text-primary" strokeWidth={1.5} />
                    </div>
                    <span className="absolute -top-2 -right-2 w-7 h-7 rounded-xl bg-gradient-primary text-primary-foreground text-xs font-bold flex items-center justify-center">
                      {i + 1}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-foreground mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed max-w-[200px]">{step.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-gradient-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full" style={{ background: `radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%)` }} />
        </div>
        <div ref={statsSection.ref} className="max-w-[1440px] mx-auto px-8 relative">
          <div className="flex gap-8">
            {stats.map((stat, i) => {
              const Icon = stat.icon;
              const delayClass = i === 0 ? "" : i === 1 ? "delay-100" : i === 2 ? "delay-200" : "delay-300";
              return (
                <div
                  key={stat.label}
                  className={`flex-1 flex flex-col items-center text-center ${statsSection.inView ? `animate-fadeInUp ${delayClass}` : "opacity-0"}`}
                >
                  <div className="w-14 h-14 rounded-2xl bg-primary-foreground/10 border border-primary-foreground/20 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary-foreground" strokeWidth={1.5} />
                  </div>
                  <p className="text-5xl font-bold text-primary-foreground mb-2">{stat.value}</p>
                  <p className="text-sm text-primary-foreground/70 font-medium">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-muted/30">
        <div ref={testimonialsSection.ref} className="max-w-[1440px] mx-auto px-8">
          <div className={`text-center mb-14 ${testimonialsSection.inView ? "animate-fadeInUp" : "opacity-0"}`}>
            <span className="text-xs font-semibold text-primary uppercase tracking-widest">Social proof</span>
            <h2 className="text-4xl font-bold text-foreground mt-3 mb-4">Loved by thousands</h2>
          </div>

          <div className={`relative max-w-2xl mx-auto ${testimonialsSection.inView ? "animate-fadeInUp delay-200" : "opacity-0"}`}>
            <div className="bg-card rounded-3xl border border-border shadow-card p-10">
              <div className="flex gap-1 mb-6">
                {[0,1,2,3,4].map((i) => (
                  <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />
                ))}
              </div>
              <p className="text-lg text-foreground leading-relaxed mb-8 font-medium">
                "{testimonials[activeTestimonial].text}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-full bg-gradient-primary flex items-center justify-center">
                  <span className="text-sm font-bold text-primary-foreground">
                    {testimonials[activeTestimonial].avatar}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground">{testimonials[activeTestimonial].name}</p>
                  <p className="text-xs text-muted-foreground">{testimonials[activeTestimonial].role} · {testimonials[activeTestimonial].company}</p>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 mt-6">
              <button
                onClick={() => setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
                className="w-10 h-10 rounded-full border border-border bg-card hover:bg-muted flex items-center justify-center transition-colors shadow-card"
              >
                <ChevronLeft className="w-4 h-4 text-muted-foreground" />
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveTestimonial(i)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      i === activeTestimonial ? "w-8 bg-primary" : "w-2 bg-border"
                    }`}
                  />
                ))}
              </div>
              <button
                onClick={() => setActiveTestimonial((prev) => (prev + 1) % testimonials.length)}
                className="w-10 h-10 rounded-full border border-border bg-card hover:bg-muted flex items-center justify-center transition-colors shadow-card"
              >
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-8">
          <div className="bg-gradient-primary rounded-3xl p-16 text-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute -top-12 -left-12 w-72 h-72 rounded-full" style={{ background: `radial-gradient(circle, rgba(255,255,255,0.4) 0%, transparent 70%)` }} />
              <div className="absolute -bottom-8 -right-8 w-56 h-56 rounded-full" style={{ background: `radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%)` }} />
            </div>
            <div className="relative">
              <h2 className="text-4xl font-bold text-primary-foreground mb-4">Ready to elevate your events?</h2>
              <p className="text-primary-foreground/80 text-base max-w-xl mx-auto mb-8">
                Join 50,000+ users who use EventOra to create unforgettable events and meaningful sponsorships.
              </p>
              <div className="flex items-center justify-center gap-4">
                <button
                  onClick={() => onNavigate("attendee")}
                  className="px-8 py-3.5 rounded-2xl font-semibold text-sm bg-card text-primary hover:bg-background hover:scale-105 transition-all duration-200 flex items-center gap-2 btn-press shadow-modal"
                >
                  Start for free
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onNavigate("sponsor")}
                  className="px-8 py-3.5 rounded-2xl font-semibold text-sm border border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 transition-all duration-200 flex items-center gap-2"
                >
                  <Shield className="w-4 h-4" />
                  Become a sponsor
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 bg-card">
        <div className="max-w-[1440px] mx-auto px-8">
          <div className="flex items-start gap-16 mb-10">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-xl bg-gradient-primary flex items-center justify-center">
                  <Zap className="w-4 h-4 text-primary-foreground" strokeWidth={2.5} />
                </div>
                <span className="text-lg font-bold text-foreground">
                  Event<span className="text-gradient-primary">Ora</span>
                </span>
              </div>
              <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
                The platform that connects event organizers, sponsors, and attendees for extraordinary experiences.
              </p>
            </div>
            {[
              { label: "Product", links: ["Features", "Pricing", "Changelog", "Roadmap"] },
              { label: "Platform", links: ["Attendees", "Organizers", "Sponsors", "Enterprise"] },
              { label: "Company", links: ["About", "Blog", "Careers", "Press"] },
              { label: "Legal", links: ["Privacy", "Terms", "Cookie Policy", "GDPR"] },
            ].map((col) => (
              <div key={col.label}>
                <p className="text-xs font-semibold text-foreground uppercase tracking-wider mb-4">{col.label}</p>
                <ul className="flex flex-col gap-2.5">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-150">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="pt-6 border-t border-border flex items-center justify-between">
            <p className="text-xs text-muted-foreground">© 2025 EventOra. All rights reserved.</p>
            <div className="flex items-center gap-6">
              {["Twitter", "LinkedIn", "GitHub", "Discord"].map((s) => (
                <a key={s} href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">{s}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
