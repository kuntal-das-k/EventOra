import { useState } from "react";
import {
  Users, Eye, BarChart3, Calendar, TrendingUp, MoreHorizontal,
  Plus, ArrowRight, Bell, Search, ChevronRight,
} from "lucide-react";
import Sidebar from "../components/Sidebar";
import StatsCard from "../components/StatsCard";
import Badge from "../components/Badge";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";

interface OrganizerDashboardProps {
  onNavigate?: (page: string) => void;
}

const chartData = [
  { name: "Jan", registrations: 120, views: 520 },
  { name: "Feb", registrations: 190, views: 680 },
  { name: "Mar", registrations: 160, views: 590 },
  { name: "Apr", registrations: 280, views: 890 },
  { name: "May", registrations: 240, views: 760 },
  { name: "Jun", registrations: 380, views: 1100 },
  { name: "Jul", registrations: 460, views: 1340 },
];

const events = [
  { id: 1, name: "Tech Innovation Summit 2025", date: "Mar 15, 2025", registrations: 1240, capacity: 1500, status: "active" as const, category: "Tech" },
  { id: 2, name: "Global Design Symposium", date: "Mar 22, 2025", registrations: 420, capacity: 600, status: "upcoming" as const, category: "Design" },
  { id: 3, name: "SaaS Growth Conference", date: "Jan 10, 2025", registrations: 560, capacity: 560, status: "completed" as const, category: "Business" },
  { id: 4, name: "Indie Dev Fest", date: "Apr 10, 2025", registrations: 80, capacity: 400, status: "upcoming" as const, category: "Tech" },
];

const formSteps = [
  { label: "Basic Info", fields: ["Event Title", "Category", "Description"] },
  { label: "Date & Venue", fields: ["Start Date", "End Date", "Location", "Capacity"] },
  { label: "Tickets", fields: ["Ticket Type", "Price", "Max Tickets"] },
  { label: "Sponsors", fields: ["Sponsorship Tiers", "Min Contribution", "Perks"] },
];

export default function OrganizerDashboard({ onNavigate: _onNavigate = () => {} }: OrganizerDashboardProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeNav, setActiveNav] = useState("overview");
  const [createStep, setCreateStep] = useState(0);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [focused, setFocused] = useState<string | null>(null);

  const statsData = [
    { title: "Total Registrations", value: "2,300", change: "+18.2%", trend: "up" as const, icon: Users },
    { title: "Event Views", value: "12,400", change: "+9.1%", trend: "up" as const, icon: Eye },
    { title: "Active Events", value: "4", change: "+1", trend: "up" as const, icon: Calendar },
    { title: "Revenue", value: "$24,580", change: "+22.4%", trend: "up" as const, icon: TrendingUp },
  ];

  const handleFieldChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div data-cmp="OrganizerDashboard" className="flex h-screen bg-background overflow-hidden">
      <Sidebar
        role="organizer"
        activeItem={activeNav}
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
        onSelect={setActiveNav}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="h-16 bg-card border-b border-border flex items-center justify-between px-8 flex-shrink-0 shadow-navbar">
          <div>
            <h1 className="text-lg font-bold text-foreground">
              {activeNav === "overview" && "Dashboard Overview"}
              {activeNav === "events" && "My Events"}
              {activeNav === "create" && "Create Event"}
              {activeNav === "attendees" && "Attendees"}
              {activeNav === "analytics" && "Analytics"}
              {activeNav === "settings" && "Settings"}
            </h1>
            <p className="text-xs text-muted-foreground">
              {activeNav === "overview" ? "Welcome back, Jane 👋" : ""}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="hidden md:flex items-center gap-2 px-4 py-2 rounded-xl bg-secondary text-secondary-foreground text-xs font-semibold hover:bg-primary hover:text-primary-foreground transition-all duration-150 btn-press"
              onClick={() => setActiveNav("create")}>
              <Plus className="w-3.5 h-3.5" />
              New Event
            </button>
            <button className="relative w-9 h-9 rounded-xl hover:bg-muted flex items-center justify-center transition-colors">
              <Bell className="w-4.5 h-4.5 text-muted-foreground" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-primary" />
            </button>
            <div className="w-8 h-8 rounded-full bg-gradient-primary flex items-center justify-center">
              <span className="text-xs font-bold text-primary-foreground">JD</span>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto">
          <div className="max-w-[1200px] mx-auto px-8 py-8">

            {/* OVERVIEW */}
            {activeNav === "overview" && (
              <div className="flex flex-col gap-8">
                {/* Stats */}
                <div className="flex gap-5">
                  {statsData.map((s, i) => (
                    <div key={s.title} className="flex-1">
                      <StatsCard {...s} delay={i * 100} />
                    </div>
                  ))}
                </div>

                {/* Chart + Recent events */}
                <div className="flex gap-6">
                  {/* Chart */}
                  <div className="flex-1 bg-card rounded-2xl border border-border shadow-card p-6 animate-fadeInUp delay-200">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <p className="text-sm font-bold text-foreground">Registration Trends</p>
                        <p className="text-xs text-muted-foreground mt-0.5">Registrations vs. views over time</p>
                      </div>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1.5">
                          <div className="w-2.5 h-2.5 rounded-full bg-primary" />
                          <span>Registrations</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <div className="w-2.5 h-2.5 rounded-full bg-accent-foreground/30" />
                          <span>Views</span>
                        </div>
                      </div>
                    </div>
                    <ResponsiveContainer width="100%" height={220}>
                      <AreaChart data={chartData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                        <defs>
                          <linearGradient id="regGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="rgba(79,70,229,1)" stopOpacity={0.15} />
                            <stop offset="95%" stopColor="rgba(79,70,229,1)" stopOpacity={0} />
                          </linearGradient>
                          <linearGradient id="viewGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="rgba(139,92,246,1)" stopOpacity={0.1} />
                            <stop offset="95%" stopColor="rgba(139,92,246,1)" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(226,232,240,0.8)" />
                        <XAxis dataKey="name" tick={{ fontSize: 11, fill: "rgba(100,116,139,1)" }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fontSize: 11, fill: "rgba(100,116,139,1)" }} axisLine={false} tickLine={false} />
                        <Tooltip
                          contentStyle={{ background: "rgba(255,255,255,1)", border: "1px solid rgba(226,232,240,1)", borderRadius: "12px", fontSize: "12px" }}
                          cursor={{ stroke: "rgba(79,70,229,0.2)", strokeWidth: 1 }}
                        />
                        <Area type="monotone" dataKey="views" stroke="rgba(139,92,246,0.6)" strokeWidth={2} fill="url(#viewGrad)" />
                        <Area type="monotone" dataKey="registrations" stroke="rgba(79,70,229,1)" strokeWidth={2.5} fill="url(#regGrad)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>

                  {/* Quick stats */}
                  <div className="w-72 flex flex-col gap-4 animate-fadeInUp delay-300">
                    <div className="bg-card border border-border rounded-2xl p-5 shadow-card">
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">Top Events</p>
                      {events.slice(0, 3).map((ev) => (
                        <div key={ev.id} className="flex items-center justify-between py-2.5 border-b border-border last:border-0">
                          <div>
                            <p className="text-xs font-medium text-foreground line-clamp-1 max-w-[140px]">{ev.name}</p>
                            <p className="text-[10px] text-muted-foreground mt-0.5">{ev.registrations.toLocaleString()} registered</p>
                          </div>
                          <div className="text-right">
                            <p className="text-xs font-semibold text-primary">{Math.round((ev.registrations / ev.capacity) * 100)}%</p>
                            <p className="text-[10px] text-muted-foreground">filled</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="bg-gradient-primary rounded-2xl p-5 text-primary-foreground">
                      <p className="text-xs font-semibold opacity-80 mb-2">Total Sponsorship</p>
                      <p className="text-2xl font-bold">$18,400</p>
                      <p className="text-xs opacity-70 mt-1">From 12 active sponsors</p>
                      <button onClick={() => setActiveNav("events")} className="mt-4 flex items-center gap-1 text-xs font-semibold opacity-90 hover:opacity-100 transition-opacity">
                        View details <ChevronRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* EVENTS TABLE */}
            {activeNav === "events" && (
              <div className="animate-fadeInUp">
                <div className="flex items-center justify-between mb-6">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="Search events..."
                      className="pl-10 pr-4 py-2 rounded-xl border border-border bg-card text-sm text-foreground placeholder:text-muted-foreground input-focus w-64"
                    />
                  </div>
                  <button
                    onClick={() => setActiveNav("create")}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-primary text-primary-foreground text-sm font-semibold hover:opacity-90 hover:scale-105 transition-all btn-press shadow-custom"
                  >
                    <Plus className="w-4 h-4" />
                    Create Event
                  </button>
                </div>

                <div className="bg-card rounded-2xl border border-border shadow-card overflow-hidden">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left px-6 py-3.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Event</th>
                        <th className="text-left px-4 py-3.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Date</th>
                        <th className="text-left px-4 py-3.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Registrations</th>
                        <th className="text-left px-4 py-3.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Capacity</th>
                        <th className="text-left px-4 py-3.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Status</th>
                        <th className="px-4 py-3.5" />
                      </tr>
                    </thead>
                    <tbody>
                      {events.map((ev, i) => (
                        <tr key={ev.id} className={`border-b border-border last:border-0 hover:bg-muted/50 transition-colors ${i < 2 ? "animate-fadeInUp" : ""}`} style={{ animationDelay: `${i * 60}ms` }}>
                          <td className="px-6 py-4">
                            <div>
                              <p className="text-sm font-medium text-foreground">{ev.name}</p>
                              <p className="text-xs text-muted-foreground mt-0.5">{ev.category}</p>
                            </div>
                          </td>
                          <td className="px-4 py-4 text-sm text-muted-foreground">{ev.date}</td>
                          <td className="px-4 py-4">
                            <div>
                              <p className="text-sm font-semibold text-foreground">{ev.registrations.toLocaleString()}</p>
                              <div className="w-24 h-1.5 bg-border rounded-full mt-1.5 overflow-hidden">
                                <div
                                  className="h-full bg-gradient-primary rounded-full"
                                  style={{ width: `${(ev.registrations / ev.capacity) * 100}%` }}
                                />
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-4 text-sm text-muted-foreground">{ev.capacity.toLocaleString()}</td>
                          <td className="px-4 py-4">
                            <Badge status={ev.status} />
                          </td>
                          <td className="px-4 py-4">
                            <button className="w-8 h-8 rounded-lg hover:bg-muted flex items-center justify-center transition-colors">
                              <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* CREATE EVENT */}
            {activeNav === "create" && (
              <div className="max-w-2xl mx-auto animate-fadeInUp">
                {/* Steps */}
                <div className="flex items-center gap-0 mb-10">
                  {formSteps.map((s, i) => (
                    <div key={s.label} className="flex items-center flex-1">
                      <button
                        onClick={() => setCreateStep(i)}
                        className="flex flex-col items-center gap-1.5 group"
                      >
                        <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-200 ${
                          i < createStep ? "bg-primary text-primary-foreground" :
                          i === createStep ? "bg-gradient-primary text-primary-foreground shadow-custom scale-110" :
                          "bg-muted text-muted-foreground"
                        }`}>
                          {i < createStep ? "✓" : i + 1}
                        </div>
                        <span className={`text-xs font-medium whitespace-nowrap ${i === createStep ? "text-primary" : "text-muted-foreground"}`}>
                          {s.label}
                        </span>
                      </button>
                      {i < formSteps.length - 1 && (
                        <div className={`flex-1 h-0.5 mx-2 rounded-full transition-all duration-300 ${i < createStep ? "bg-primary" : "bg-border"}`} />
                      )}
                    </div>
                  ))}
                </div>

                <div className="bg-card rounded-3xl border border-border shadow-card p-8 animate-scaleIn">
                  <h2 className="text-lg font-bold text-foreground mb-1">{formSteps[createStep].label}</h2>
                  <p className="text-sm text-muted-foreground mb-6">Step {createStep + 1} of {formSteps.length}</p>

                  <div className="flex flex-col gap-4">
                    {formSteps[createStep].fields.map((field) => {
                      const fieldKey = field.toLowerCase().replace(/\s+/g, "_");
                      return (
                        <div key={field} className="floating-label-group relative">
                          {field.includes("Description") ? (
                            <>
                              <textarea
                                id={fieldKey}
                                rows={3}
                                placeholder=" "
                                value={formData[fieldKey] || ""}
                                onFocus={() => setFocused(fieldKey)}
                                onBlur={() => setFocused(null)}
                                onChange={(e) => handleFieldChange(fieldKey, e.target.value)}
                                className={`w-full px-4 pt-6 pb-2 rounded-xl border bg-background text-sm text-foreground input-focus resize-none ${focused === fieldKey ? "border-primary/60" : "border-border"}`}
                              />
                              <label htmlFor={fieldKey} className="absolute left-4 top-3 text-xs text-muted-foreground pointer-events-none transition-all duration-200">
                                {field}
                              </label>
                            </>
                          ) : (
                            <>
                              <input
                                id={fieldKey}
                                type={field.includes("Date") ? "date" : "text"}
                                placeholder=" "
                                value={formData[fieldKey] || ""}
                                onFocus={() => setFocused(fieldKey)}
                                onBlur={() => setFocused(null)}
                                onChange={(e) => handleFieldChange(fieldKey, e.target.value)}
                                className={`w-full px-4 pt-6 pb-2 rounded-xl border bg-background text-sm text-foreground input-focus ${focused === fieldKey ? "border-primary/60" : "border-border"}`}
                              />
                              <label htmlFor={fieldKey} className="absolute left-4 top-3 text-xs text-muted-foreground pointer-events-none transition-all duration-200">
                                {field}
                              </label>
                            </>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between mt-8">
                    <button
                      onClick={() => setCreateStep(Math.max(0, createStep - 1))}
                      disabled={createStep === 0}
                      className="px-5 py-2.5 rounded-xl border border-border text-sm font-medium text-muted-foreground hover:text-foreground hover:border-primary/30 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      Back
                    </button>
                    <button
                      onClick={() => {
                        if (createStep < formSteps.length - 1) setCreateStep(createStep + 1);
                        else setActiveNav("events");
                      }}
                      className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-primary text-primary-foreground text-sm font-semibold hover:opacity-90 hover:scale-105 transition-all btn-press shadow-custom"
                    >
                      {createStep < formSteps.length - 1 ? "Continue" : "Publish Event"}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* ANALYTICS */}
            {activeNav === "analytics" && (
              <div className="flex flex-col gap-6 animate-fadeInUp">
                <div className="flex gap-5">
                  {statsData.map((s, i) => (
                    <div key={s.title} className="flex-1">
                      <StatsCard {...s} delay={i * 80} />
                    </div>
                  ))}
                </div>
                <div className="bg-card rounded-2xl border border-border shadow-card p-6">
                  <p className="text-sm font-bold text-foreground mb-1">Registration Analytics</p>
                  <p className="text-xs text-muted-foreground mb-6">7-month trend analysis</p>
                  <ResponsiveContainer width="100%" height={280}>
                    <AreaChart data={chartData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="regGrad2" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="rgba(79,70,229,1)" stopOpacity={0.2} />
                          <stop offset="95%" stopColor="rgba(79,70,229,1)" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(226,232,240,0.8)" />
                      <XAxis dataKey="name" tick={{ fontSize: 11, fill: "rgba(100,116,139,1)" }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 11, fill: "rgba(100,116,139,1)" }} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{ background: "rgba(255,255,255,1)", border: "1px solid rgba(226,232,240,1)", borderRadius: "12px", fontSize: "12px" }} />
                      <Area type="monotone" dataKey="registrations" stroke="rgba(79,70,229,1)" strokeWidth={2.5} fill="url(#regGrad2)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}

            {/* OTHER TABS PLACEHOLDER */}
            {(activeNav === "attendees" || activeNav === "settings") && (
              <div className="flex flex-col items-center justify-center py-24 text-center animate-fadeInUp">
                <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center mb-4">
                  <BarChart3 className="w-8 h-8 text-primary" />
                </div>
                <p className="text-sm font-semibold text-foreground mb-1 capitalize">{activeNav} Section</p>
                <p className="text-xs text-muted-foreground">This section is coming soon</p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
