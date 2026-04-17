import {
  LayoutDashboard,
  CalendarDays,
  Plus,
  Users,
  BarChart3,
  Settings,
  Bell,
  ChevronLeft,
  ChevronRight,
  Ticket,
  Search,
  TrendingUp,
  FileText,
} from "lucide-react";

interface SidebarItem {
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  label: string;
  id: string;
  badge?: number;
}

interface SidebarProps {
  role?: "organizer" | "attendee" | "sponsor";
  activeItem?: string;
  collapsed?: boolean;
  onToggle?: () => void;
  onSelect?: (id: string) => void;
}

const organizerItems: SidebarItem[] = [
  { icon: LayoutDashboard, label: "Overview", id: "overview" },
  { icon: CalendarDays, label: "My Events", id: "events", badge: 3 },
  { icon: Plus, label: "Create Event", id: "create" },
  { icon: Users, label: "Attendees", id: "attendees" },
  { icon: BarChart3, label: "Analytics", id: "analytics" },
  { icon: Settings, label: "Settings", id: "settings" },
];

const attendeeItems: SidebarItem[] = [
  { icon: LayoutDashboard, label: "Dashboard", id: "overview" },
  { icon: Search, label: "Discover", id: "discover" },
  { icon: Ticket, label: "My Tickets", id: "tickets", badge: 2 },
  { icon: CalendarDays, label: "Calendar", id: "calendar" },
  { icon: Bell, label: "Notifications", id: "notifications", badge: 5 },
  { icon: Settings, label: "Settings", id: "settings" },
];

const sponsorItems: SidebarItem[] = [
  { icon: LayoutDashboard, label: "Overview", id: "overview" },
  { icon: Search, label: "Discover Events", id: "discover" },
  { icon: FileText, label: "Proposals", id: "proposals", badge: 4 },
  { icon: TrendingUp, label: "ROI Tracking", id: "tracking" },
  { icon: BarChart3, label: "Analytics", id: "analytics" },
  { icon: Settings, label: "Settings", id: "settings" },
];

const roleItems: Record<string, SidebarItem[]> = {
  organizer: organizerItems,
  attendee: attendeeItems,
  sponsor: sponsorItems,
};

const roleLabels: Record<string, string> = {
  organizer: "Organizer",
  attendee: "Attendee",
  sponsor: "Sponsor",
};

export default function Sidebar({
  role = "organizer",
  activeItem = "overview",
  collapsed = false,
  onToggle = () => {},
  onSelect = () => {},
}: SidebarProps) {
  const items = roleItems[role] || organizerItems;

  return (
    <aside
      data-cmp="Sidebar"
      className={`h-screen sticky top-0 flex flex-col bg-sidebar border-r border-sidebar-border transition-all duration-300 ease-in-out ${
        collapsed ? "w-[70px]" : "w-[240px]"
      }`}
    >
      {/* Logo area */}
      <div className={`h-16 flex items-center border-b border-sidebar-border px-4 ${collapsed ? "justify-center" : "justify-between"}`}>
        {!collapsed && (
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-primary flex items-center justify-center">
              <LayoutDashboard className="w-3.5 h-3.5 text-primary-foreground" strokeWidth={2.5} />
            </div>
            <div>
              <p className="text-sm font-bold text-foreground leading-tight">EventOra</p>
              <p className="text-xs text-muted-foreground">{roleLabels[role]}</p>
            </div>
          </div>
        )}
        <button
          onClick={onToggle}
          className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-sidebar-accent transition-colors duration-150"
        >
          {collapsed ? (
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          ) : (
            <ChevronLeft className="w-4 h-4 text-muted-foreground" />
          )}
        </button>
      </div>

      {/* Nav items */}
      <nav className="flex-1 py-4 px-3 flex flex-col gap-1 overflow-y-auto">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeItem === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelect(item.id)}
              title={collapsed ? item.label : undefined}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-150 group relative ${
                collapsed ? "justify-center" : ""
              } ${
                isActive
                  ? "bg-sidebar-accent text-sidebar-primary font-semibold"
                  : "text-muted-foreground hover:bg-sidebar-accent hover:text-foreground"
              }`}
            >
              <Icon
                className={`w-4.5 h-4.5 flex-shrink-0 transition-colors ${
                  isActive ? "text-sidebar-primary" : "text-muted-foreground group-hover:text-foreground"
                }`}
                strokeWidth={isActive ? 2.5 : 2}
              />
              {!collapsed && (
                <span className="text-sm flex-1 text-left">{item.label}</span>
              )}
              {!collapsed && item.badge && item.badge > 0 && (
                <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center">
                  {item.badge}
                </span>
              )}
              {collapsed && item.badge && item.badge > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-primary" />
              )}
            </button>
          );
        })}
      </nav>

      {/* User avatar footer */}
      {!collapsed && (
        <div className="p-3 border-t border-sidebar-border">
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-sidebar-accent transition-colors cursor-pointer">
            <div className="w-7 h-7 rounded-full bg-gradient-primary flex items-center justify-center flex-shrink-0">
              <span className="text-xs font-bold text-primary-foreground">JD</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">Jane Doe</p>
              <p className="text-xs text-muted-foreground truncate">jane@example.com</p>
            </div>
          </div>
        </div>
      )}

      {collapsed && (
        <div className="p-3 border-t border-sidebar-border flex justify-center">
          <div className="w-8 h-8 rounded-full bg-gradient-primary flex items-center justify-center cursor-pointer">
            <span className="text-xs font-bold text-primary-foreground">JD</span>
          </div>
        </div>
      )}
    </aside>
  );
}
