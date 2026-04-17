import { useState } from "react";
import { Search, Bell, SlidersHorizontal, X } from "lucide-react";
import EventCard from "../components/EventCard";
import Sidebar from "../components/Sidebar";
import RegistrationModal from "../components/RegistrationModal";

interface AttendeeDashboardProps {
  onNavigate?: (page: string) => void;
}

const events = [
  { id: 1, title: "Tech Innovation Summit 2025", category: "Tech", date: "Mar 15, 2025", location: "San Francisco, CA", attendees: 1240, price: "Free" },
  { id: 2, title: "Global Design Symposium", category: "Design", date: "Mar 22, 2025", location: "New York, NY", attendees: 840, price: "$49" },
  { id: 3, title: "SaaS Growth Conference", category: "Business", date: "Apr 3, 2025", location: "Austin, TX", attendees: 560, price: "$129" },
  { id: 4, title: "Indie Dev Fest", category: "Tech", date: "Apr 10, 2025", location: "Seattle, WA", attendees: 320, price: "Free" },
  { id: 5, title: "Brand & Identity Workshop", category: "Design", date: "Apr 18, 2025", location: "Chicago, IL", attendees: 200, price: "$79" },
  { id: 6, title: "HealthTech Forward", category: "Health", date: "May 5, 2025", location: "Boston, MA", attendees: 710, price: "$29" },
];

const categories = ["All", "Tech", "Design", "Business", "Health", "Music"];

export default function AttendeeDashboard({ onNavigate: _onNavigate = () => {} }: AttendeeDashboardProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeNav, setActiveNav] = useState("discover");
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [filterOpen, setFilterOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(events[0]);
  const [notifications] = useState(3);

  const filtered = events.filter((e) => {
    const matchesSearch = e.title.toLowerCase().includes(search.toLowerCase()) ||
      e.location.toLowerCase().includes(search.toLowerCase());
    const matchesCat = selectedCategory === "All" || e.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <div data-cmp="AttendeeDashboard" className="flex h-screen bg-background overflow-hidden">
      <Sidebar
        role="attendee"
        activeItem={activeNav}
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
        onSelect={setActiveNav}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="h-16 bg-card border-b border-border flex items-center justify-between px-8 flex-shrink-0 shadow-navbar">
          <div>
            <h1 className="text-lg font-bold text-foreground">Discover Events</h1>
            <p className="text-xs text-muted-foreground">Find your next great experience</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative w-9 h-9 rounded-xl hover:bg-muted flex items-center justify-center transition-colors">
              <Bell className="w-4.5 h-4.5 text-muted-foreground" />
              {notifications > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-primary" />
              )}
            </button>
            <div className="w-8 h-8 rounded-full bg-gradient-primary flex items-center justify-center">
              <span className="text-xs font-bold text-primary-foreground">JD</span>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-[1200px] mx-auto px-8 py-8">
            {/* Search & filter bar */}
            <div className="flex items-center gap-4 mb-6 animate-fadeInUp">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search events, locations..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-border bg-card text-sm text-foreground placeholder:text-muted-foreground input-focus"
                />
                {search && (
                  <button
                    onClick={() => setSearch("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2"
                  >
                    <X className="w-4 h-4 text-muted-foreground hover:text-foreground transition-colors" />
                  </button>
                )}
              </div>
              <button
                onClick={() => setFilterOpen(!filterOpen)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium transition-all duration-150 ${
                  filterOpen ? "border-primary bg-secondary text-secondary-foreground" : "border-border bg-card text-muted-foreground hover:text-foreground hover:border-primary/40"
                }`}
              >
                <SlidersHorizontal className="w-4 h-4" />
                Filters
              </button>
            </div>

            {/* Category pills */}
            <div className="flex items-center gap-2 mb-6 animate-fadeInUp delay-100 flex-wrap">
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

            {/* Filters panel */}
            {filterOpen && (
              <div className="bg-card border border-border rounded-2xl p-5 mb-6 animate-scaleIn shadow-card">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-sm font-semibold text-foreground">Advanced Filters</p>
                  <button onClick={() => setFilterOpen(false)}>
                    <X className="w-4 h-4 text-muted-foreground hover:text-foreground transition-colors" />
                  </button>
                </div>
                <div className="flex gap-6">
                  <div className="flex-1">
                    <p className="text-xs font-medium text-muted-foreground mb-2">Date Range</p>
                    <div className="flex gap-2">
                      {["This Week", "This Month", "Next 3 Months"].map((d) => (
                        <button key={d} className="px-3 py-1.5 rounded-lg border border-border text-xs text-muted-foreground hover:border-primary/40 hover:text-foreground transition-all">
                          {d}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-medium text-muted-foreground mb-2">Price</p>
                    <div className="flex gap-2">
                      {["Free", "Paid", "All"].map((p) => (
                        <button key={p} className="px-3 py-1.5 rounded-lg border border-border text-xs text-muted-foreground hover:border-primary/40 hover:text-foreground transition-all">
                          {p}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-medium text-muted-foreground mb-2">Format</p>
                    <div className="flex gap-2">
                      {["In-person", "Virtual", "Hybrid"].map((f) => (
                        <button key={f} className="px-3 py-1.5 rounded-lg border border-border text-xs text-muted-foreground hover:border-primary/40 hover:text-foreground transition-all">
                          {f}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Results count */}
            <p className="text-sm text-muted-foreground mb-5 animate-fadeInUp delay-200">
              Showing <span className="font-semibold text-foreground">{filtered.length}</span> events
              {selectedCategory !== "All" && ` in ${selectedCategory}`}
              {search && ` matching "${search}"`}
            </p>

            {/* Event grid */}
            {filtered.length > 0 ? (
              <div className="flex flex-wrap gap-6">
                {filtered.map((event, i) => (
                  <div key={event.id} className="w-[calc(33.33%-16px)]" style={{ minWidth: "280px" }}>
                    <EventCard
                      title={event.title}
                      category={event.category}
                      date={event.date}
                      location={event.location}
                      attendees={event.attendees}
                      price={event.price}
                      delay={i < 3 ? i * 100 : 0}
                      onRegister={() => {
                        setSelectedEvent(event);
                        setModalOpen(true);
                      }}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-20 flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-4">
                  <Search className="w-8 h-8 text-muted-foreground" />
                </div>
                <p className="text-sm font-semibold text-foreground mb-1">No events found</p>
                <p className="text-xs text-muted-foreground">Try adjusting your search or filters</p>
              </div>
            )}
          </div>
        </main>
      </div>

      <RegistrationModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        eventTitle={selectedEvent.title}
        eventDate={selectedEvent.date}
        eventLocation={selectedEvent.location}
      />
    </div>
  );
}
