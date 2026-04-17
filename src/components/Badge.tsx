interface BadgeProps {
  status?: "pending" | "accepted" | "rejected" | "active" | "upcoming" | "completed";
  label?: string;
}

const statusConfig: Record<string, { bg: string; text: string; dot: string }> = {
  pending:   { bg: "bg-amber-50",  text: "text-amber-700",  dot: "bg-amber-400"  },
  accepted:  { bg: "bg-emerald-50", text: "text-emerald-700", dot: "bg-emerald-500" },
  rejected:  { bg: "bg-red-50",   text: "text-red-600",    dot: "bg-red-400"    },
  active:    { bg: "bg-secondary", text: "text-secondary-foreground", dot: "bg-primary" },
  upcoming:  { bg: "bg-accent",   text: "text-accent-foreground", dot: "bg-primary/70" },
  completed: { bg: "bg-muted",    text: "text-muted-foreground",  dot: "bg-muted-foreground" },
};

export default function Badge({
  status = "pending",
  label,
}: BadgeProps) {
  const config = statusConfig[status] || statusConfig.pending;
  const displayLabel = label || status.charAt(0).toUpperCase() + status.slice(1);

  return (
    <span
      data-cmp="Badge"
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${config.bg} ${config.text}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${config.dot}`} />
      {displayLabel}
    </span>
  );
}
