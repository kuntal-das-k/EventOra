import { useState } from "react";
import {
  DollarSign, TrendingUp, Target, BarChart3, Bell, Search,
  MapPin, Calendar, Users, ArrowUpRight, Eye, ChevronRight,
  Star, Filter,
} from "lucide-react";
import Sidebar from "../components/Sidebar";
import StatsCard from "../components/StatsCard";
import ProposalModal from "../components/ProposalModal";
import Badge from "../components/Badge";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell,
} from "recharts";

interface SponsorDashboardProps {
  onNavigate?: (page: string) => void;
}

const events = [
  { id: 1, title: "Tech Innovation Summit 2025", category: "Tech", date: "Mar 15, 2025", location: "San Francisco, CA", attendees: 1240, match: 98, tier: "Gold" },
  { id: 2, title: "Global Design Symposium", category: "Design", date: "Mar 22, 2025", location: "New York, NY", attendees: 840, match: 87, tier: "Silver" },
  { id: 3, title: "SaaS Growth Conference", category: "Business", date: "Apr 3, 2025", location: "Austin, TX", attendees: 560, match: 76, tier: "Bronze" },
  { id: 4, title: "AI & ML Developers Summit", category: "Tech", date: "Apr 18, 2025", location: "Seattle, WA", attendees: 920, match: 94, tier: "Gold" },
  { id: 5, title: "Brand & Identity Workshop", category: "Design", date: "May 10, 2025", location: "Chicago, IL", attendees: 200, match: 65, tier: "Bronze" },
  { id: 6, title: "HealthTech Forward", category: "Health", date: "May 5, 2025", location: "Boston, MA", attendees: 710, match: 72, tier: "Silver" },
];

const proposals = [
  { event: "Tech Innovation Summit 2025", tier: "Gold", amount: "$5,000", status: "accepted" as const, date: "Feb 20, 2025", impressions: "~24K" },
  { event: "Global Design Symposium", tier: "Silver", amount: "$2,500", status: "pending" as const, date: "Feb 25, 2025", impressions: "~12K" },
  { event: "SaaS Growth Conference", tier: "Bronze", amount: "$800", status: "rejected" as const, date: "Jan 15, 2025", impressions: "~4K" },
  { event: "AI & ML Developers Summit", tier: "Gold", amount: "$5,000", status: "pending" as const, date: "Mar 1, 2025", impressions: "~20K" },
];

const roiData = [
  { month: "Nov", roi: 1.8 },
  { month: "Dec", roi: 2.4 },
  { month: "Jan", roi: 2.1 },
  { month: "Feb", roi: 3.2 },
  { month: "Mar", roi: 2.9 },
  { month: "Apr", roi: 3.8 },
];

const pieData = [
  { name: "Tech", value: 55, color: "rgba(79,70,229,1)" },
  { name: "Design", value: 25, color: "rgba(139,92,246,1)" },
  { name: "Business", value: 15, color: "rgba(99,102,241,0.6)" },
  { name: "Health", value: 5, color: "rgba(165,180,252,0.8)" },
];

export default function SponsorDashboard({ onNavigate: _onNavigate = () => {} }: SponsorDashboardProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeNav, setActiveNav] = useState("discover");
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(events[0]);

  const categories = ["All", "Tech", "Design", "Business", "Health"];

  const statsData = [
    { title: "Total Invested", value: "$13,300", change: "+$5,000", trend: "up" as const, icon: DollarSign },
    { title: "Active Sponsorships", value: "2", change: "+1 this month", trend: "up" as const, icon: Target },
    { title: "Brand Impressions", value: "36K+", change: "+18.2%", trend: "up" as const, icon: Eye },
    { title: "Avg. ROI", value: "3.2×", change: "+0.4 vs last month", trend: "up" as const, icon: TrendingUp },
  ];

  const filteredEvents = events.filter((e) => {
    const matchesCat = selectedCategory === "All" || e.category === selectedCategory;
    const matchesSearch = e.title.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div data-cmp="SponsorDashboard" className="flex h-screen bg-background overflow-hidden">
      <Sidebar
        role="sponsor"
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
              {activeNav === "discover" && "Discover Events"}
              {activeNav === "proposals" && "My Proposals"}
              {activeNav === "analytics" && "ROI Analytics"}
              {activeNav === "overview" && "Sponsor Overview"}
              {activeNav === "settings" && "Settings"}
            </h1>
            <p className="text-xs text-muted-foreground">
              {activeNav === "discover" ? "Find events that match your brand" : ""}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-secondary border border-border">
              <div className="w-2 h-2 rounded-full bg-primary" />
              <span className="text-xs font-semibold text-secondary-foreground">Premium Sponsor</span>
            </div>
            <button className="relative w-9 h-9 rounded-xl hover:bg-muted flex items-center justify-center transition-colors">
              <Bell className="w-4.5 h-4.5 text-muted-foreground" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-primary" />
            </button>
            <div className="w-8 h-8 rounded-full bg-gradient-primary flex items-center justify-center">
              <span className="text-xs font-bold text-primary-foreground">NC</span>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto">
          <div className="max-w-[1200px] mx-auto px-8 py-8">

            {/* DISCOVER */}
            {activeNav === "discover" && (
              <div className="flex flex-col gap-6">
                {/* Search & filter */}
                <div className="flex items-center gap-4 animate-fadeInUp">
                  <div className="flex-1 relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="Search events by name or category..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-border bg-card text-sm text-foreground placeholder:text-muted-foreground input-focus"
                    />
                  </div>
                  <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border bg-card text-sm text-muted-foreground hover:text-foreground hover:border-primary/40 transition-all">
                    <Filter className="w-4 h-4" />
                    Filters
                  </button>
                </div>

                {/* Category pills */}
                <div className="flex items-center gap-2 animate-fadeInUp delay-100 flex-wrap">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-150 btn-press ${
                        selectedCategory === cat
                          ? "bg-primary text-primary-foreground shadow-custom"
                          : "bg-card border border-border text-muted-foreground hover:border-primary/30 hover:text-foreground"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {/* Match score banner */}
                <div className="bg-secondary rounded-2xl border border-border p-4 flex items-center gap-4 animate-fadeInUp delay-200">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Star className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">AI-Powered Match Scores</p>
                    <p className="text-xs text-muted-foreground mt-0.5">Events are ranked by audience alignment with your brand profile</p>
                  </div>
                </div>

                {/* Event cards */}
                <div className="flex flex-col gap-4 animate-fadeInUp delay-300">
                  {filteredEvents.map((ev, i) => (
                    <div
                      key={ev.id}
                      className="bg-card rounded-2xl border border-border shadow-card hover:shadow-card-hover transition-card hover-lift p-5"
                    >
                      <div className="flex items-center gap-5">
                        {/* Color accent strip */}
                        <div className="w-1.5 h-16 rounded-full bg-gradient-primary flex-shrink-0" />

                        {/* Event info */}
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs font-semibold px-2 py-0.5 rounded-lg bg-secondary text-secondary-foreground">
                              {ev.category}
                            </span>
                            <span className="text-xs text-muted-foreground">·</span>
                            <span className="text-xs text-muted-foreground">{ev.tier} Tier Available</span>
                          </div>
                          <p className="text-sm font-bold text-foreground mb-2">{ev.title}</p>
                          <div className="flex items-center gap-4 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5" />
                              {ev.date}
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3.5 h-3.5" />
                              {ev.location}
                            </span>
                            <span className="flex items-center gap-1">
                              <Users className="w-3.5 h-3.5" />
                              {ev.attendees.toLocaleString()} attendees
                            </span>
                          </div>
                        </div>

                        {/* Match score */}
                        <div className="flex flex-col items-center gap-1 px-5 border-l border-border">
                          <div className="relative w-14 h-14">
                            <svg viewBox="0 0 56 56" className="w-14 h-14 -rotate-90">
                              <circle cx="28" cy="28" r="22" fill="none" stroke="rgba(226,232,240,1)" strokeWidth="4" />
                              <circle
                                cx="28" cy="28" r="22" fill="none"
                                stroke="rgba(79,70,229,1)" strokeWidth="4"
                                strokeLinecap="round"
                                strokeDasharray={`${2 * Math.PI * 22}`}
                                strokeDashoffset={`${2 * Math.PI * 22 * (1 - ev.match / 100)}`}
                              />
                            </svg>
                            <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-primary rotate-90 translate-y-0"
                              style={{ transform: "none" }}>
                              {ev.match}%
                            </span>
                          </div>
                          <p className="text-[10px] text-muted-foreground">Match</p>
                        </div>

                        {/* CTA */}
                        <button
                          onClick={() => {
                            setSelectedEvent(ev);
                            setModalOpen(true);
                          }}
                          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-primary text-primary-foreground text-sm font-semibold hover:opacity-90 hover:scale-105 transition-all btn-press shadow-custom ml-2 flex-shrink-0"
                        >
                          Propose
                          <ArrowUpRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* PROPOSALS */}
            {activeNav === "proposals" && (
              <div className="animate-fadeInUp">
                <div className="bg-card rounded-2xl border border-border shadow-card overflow-hidden">
                  <div className="px-6 py-4 border-b border-border flex items-center justify-between">
                    <p className="text-sm font-bold text-foreground">Sponsorship Proposals</p>
                    <button
                      onClick={() => setActiveNav("discover")}
                      className="flex items-center gap-1.5 text-xs font-semibold text-primary hover:gap-2.5 transition-all"
                    >
                      + New Proposal <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border bg-muted/30">
                        <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Event</th>
                        <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Tier</th>
                        <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Amount</th>
                        <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Est. Impressions</th>
                        <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Submitted</th>
                        <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {proposals.map((p, i) => (
                        <tr key={i} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                          <td className="px-6 py-4 text-sm font-medium text-foreground max-w-[220px]">
                            <span className="line-clamp-1">{p.event}</span>
                          </td>
                          <td className="px-4 py-4">
                            <span className={`text-xs font-semibold px-2.5 py-1 rounded-lg ${
                              p.tier === "Gold" ? "bg-amber-50 text-amber-700" :
                              p.tier === "Silver" ? "bg-slate-100 text-slate-600" :
                              "bg-orange-50 text-orange-600"
                            }`}>
                              {p.tier}
                            </span>
                          </td>
                          <td className="px-4 py-4 text-sm font-semibold text-foreground">{p.amount}</td>
                          <td className="px-4 py-4 text-sm text-muted-foreground">{p.impressions}</td>
                          <td className="px-4 py-4 text-sm text-muted-foreground">{p.date}</td>
                          <td className="px-4 py-4">
                            <Badge status={p.status} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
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

                <div className="flex gap-6">
                  {/* ROI Bar chart */}
                  <div className="flex-1 bg-card rounded-2xl border border-border shadow-card p-6">
                    <p className="text-sm font-bold text-foreground mb-1">ROI Over Time</p>
                    <p className="text-xs text-muted-foreground mb-5">Average return on investment per month</p>
                    <ResponsiveContainer width="100%" height={220}>
                      <BarChart data={roiData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(226,232,240,0.8)" />
                        <XAxis dataKey="month" tick={{ fontSize: 11, fill: "rgba(100,116,139,1)" }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fontSize: 11, fill: "rgba(100,116,139,1)" }} axisLine={false} tickLine={false} />
                        <Tooltip
                          formatter={(val: number) => [`${val}×`, "ROI"]}
                          contentStyle={{ background: "rgba(255,255,255,1)", border: "1px solid rgba(226,232,240,1)", borderRadius: "12px", fontSize: "12px" }}
                        />
                        <Bar dataKey="roi" radius={[8, 8, 0, 0]} fill="rgba(79,70,229,1)" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>

                  {/* Category breakdown */}
                  <div className="w-72 bg-card rounded-2xl border border-border shadow-card p-6">
                    <p className="text-sm font-bold text-foreground mb-1">Spend by Category</p>
                    <p className="text-xs text-muted-foreground mb-4">Distribution of sponsorship budget</p>
                    <div className="flex justify-center mb-4">
                      <PieChart width={160} height={160}>
                        <Pie data={pieData} cx={75} cy={75} innerRadius={50} outerRadius={75} paddingAngle={3} dataKey="value">
                          {pieData.map((entry, i) => (
                            <Cell key={i} fill={entry.color} />
                          ))}
                        </Pie>
                      </PieChart>
                    </div>
                    <div className="flex flex-col gap-2">
                      {pieData.map((item) => (
                        <div key={item.name} className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-2.5 h-2.5 rounded-full" style={{ background: item.color }} />
                            <span className="text-xs text-muted-foreground">{item.name}</span>
                          </div>
                          <span className="text-xs font-semibold text-foreground">{item.value}%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* OVERVIEW */}
            {activeNav === "overview" && (
              <div className="flex flex-col gap-6 animate-fadeInUp">
                <div className="flex gap-5">
                  {statsData.map((s, i) => (
                    <div key={s.title} className="flex-1">
                      <StatsCard {...s} delay={i * 80} />
                    </div>
                  ))}
                </div>
                <div className="flex gap-6">
                  <div className="flex-1 bg-card rounded-2xl border border-border shadow-card p-6">
                    <p className="text-sm font-bold text-foreground mb-4">Recent Activity</p>
                    {proposals.slice(0, 3).map((p, i) => (
                      <div key={i} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                        <div>
                          <p className="text-xs font-medium text-foreground">{p.event}</p>
                          <p className="text-[11px] text-muted-foreground mt-0.5">{p.tier} · {p.amount} · {p.date}</p>
                        </div>
                        <Badge status={p.status} />
                      </div>
                    ))}
                    <button onClick={() => setActiveNav("proposals")} className="mt-4 text-xs font-semibold text-primary flex items-center gap-1 hover:gap-2 transition-all">
                      View all proposals <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="w-72 bg-gradient-primary rounded-2xl p-6">
                    <p className="text-xs font-semibold text-primary-foreground/70 mb-2">Top Recommended</p>
                    <p className="text-sm font-bold text-primary-foreground mb-1">AI & ML Developers Summit</p>
                    <p className="text-xs text-primary-foreground/70 mb-4">94% match score · 920 attendees</p>
                    <button
                      onClick={() => { setSelectedEvent(events[3]); setModalOpen(true); }}
                      className="w-full py-2.5 rounded-xl bg-primary-foreground/10 border border-primary-foreground/20 text-xs font-semibold text-primary-foreground hover:bg-primary-foreground/20 transition-all"
                    >
                      Send Proposal
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* SETTINGS */}
            {activeNav === "settings" && (
              <div className="flex flex-col items-center justify-center py-24 text-center animate-fadeInUp">
                <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center mb-4">
                  <BarChart3 className="w-8 h-8 text-primary" />
                </div>
                <p className="text-sm font-semibold text-foreground mb-1">Settings</p>
                <p className="text-xs text-muted-foreground">This section is coming soon</p>
              </div>
            )}
          </div>
        </main>
      </div>

      <ProposalModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        eventTitle={selectedEvent.title}
      />
    </div>
  );
}
