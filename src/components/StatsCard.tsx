import { TrendingUp, TrendingDown } from "lucide-react";

interface StatsCardProps {
  title?: string;
  value?: string;
  change?: string;
  trend?: "up" | "down" | "neutral";
  icon?: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  delay?: number;
}

export default function StatsCard({
  title = "Total Registrations",
  value = "1,234",
  change = "+12.5%",
  trend = "up",
  icon: Icon,
  delay = 0,
}: StatsCardProps) {
  const delayClass =
    delay === 100 ? "delay-100" :
    delay === 200 ? "delay-200" :
    delay === 300 ? "delay-300" : "";

  return (
    <div
      data-cmp="StatsCard"
      className={`opacity-0-init animate-fadeInUp ${delayClass} bg-card border border-border rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-card hover-lift`}
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">{title}</p>
          <p className="text-2xl font-bold text-foreground">{value}</p>
        </div>
        {Icon && (
          <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center flex-shrink-0">
            <Icon className="w-5 h-5 text-primary" strokeWidth={2} />
          </div>
        )}
      </div>
      <div className="flex items-center gap-1.5">
        {trend === "up" && <TrendingUp className="w-3.5 h-3.5 text-primary" />}
        {trend === "down" && <TrendingDown className="w-3.5 h-3.5 text-destructive" />}
        <span className={`text-xs font-semibold ${
          trend === "up" ? "text-primary" :
          trend === "down" ? "text-destructive" : "text-muted-foreground"
        }`}>
          {change}
        </span>
        <span className="text-xs text-muted-foreground">vs last month</span>
      </div>
    </div>
  );
}
