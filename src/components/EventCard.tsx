import { Calendar, MapPin, Users, ArrowRight, Tag } from "lucide-react";

interface EventCardProps {
  title?: string;
  category?: string;
  date?: string;
  location?: string;
  attendees?: number;
  image?: string;
  price?: string;
  onRegister?: () => void;
  delay?: number;
}

const categoryColors: Record<string, string> = {
  Tech: "bg-secondary text-secondary-foreground",
  Music: "bg-accent text-accent-foreground",
  Business: "bg-muted text-muted-foreground",
  Design: "bg-secondary text-secondary-foreground",
  Health: "bg-muted text-foreground",
};

const categoryGradients: Record<string, string> = {
  Tech: "from-indigo-400/20 via-purple-300/10 to-sky-300/20",
  Music: "from-pink-300/20 via-rose-200/10 to-orange-200/20",
  Business: "from-slate-300/20 via-blue-200/10 to-indigo-200/20",
  Design: "from-violet-300/20 via-purple-200/10 to-indigo-200/20",
  Health: "from-emerald-300/20 via-teal-200/10 to-cyan-200/20",
};

const illustrations = [
  ["◯", "△", "□"],
  ["✦", "◈", "⟡"],
  ["❋", "◉", "◌"],
  ["⬡", "⬢", "⬣"],
  ["⊕", "⊗", "⊙"],
];

export default function EventCard({
  title = "Tech Innovation Summit 2025",
  category = "Tech",
  date = "Mar 15, 2025",
  location = "San Francisco, CA",
  attendees = 1240,
  price = "Free",
  onRegister = () => {},
  delay = 0,
}: EventCardProps) {
  const colorClass = categoryColors[category] || categoryColors.Tech;
  const gradientClass = categoryGradients[category] || categoryGradients.Tech;
  const illustIdx = Math.abs(title.charCodeAt(0)) % illustrations.length;
  const shapes = illustrations[illustIdx];

  const delayClass =
    delay === 100 ? "delay-100" :
    delay === 200 ? "delay-200" :
    delay === 300 ? "delay-300" :
    delay === 400 ? "delay-400" : "";

  return (
    <div
      data-cmp="EventCard"
      className={`opacity-0-init animate-fadeInUp ${delayClass} bg-card rounded-2xl border border-border shadow-card hover:shadow-card-hover transition-card hover-lift overflow-hidden cursor-pointer group`}
    >
      {/* Image area */}
      <div className={`h-44 bg-gradient-to-br ${gradientClass} relative overflow-hidden flex items-center justify-center`}>
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-4 right-6 text-4xl opacity-20 animate-float">{shapes[0]}</div>
          <div className="absolute bottom-6 left-8 text-3xl opacity-15 animate-float delay-200">{shapes[1]}</div>
          <div className="absolute top-10 left-1/2 text-2xl opacity-10 animate-float delay-400">{shapes[2]}</div>
        </div>
        <div className="relative z-10 text-center px-6">
          <div className="text-5xl mb-2 opacity-40">{shapes[0]}</div>
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">{category}</p>
        </div>
        {/* Price badge */}
        <div className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold ${
          price === "Free" ? "bg-accent text-accent-foreground" : "bg-primary text-primary-foreground"
        }`}>
          {price}
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-3">
          <h3 className="font-semibold text-foreground text-sm leading-snug line-clamp-2 group-hover:text-primary transition-colors duration-150">
            {title}
          </h3>
          <span className={`flex-shrink-0 px-2.5 py-0.5 rounded-full text-xs font-medium ${colorClass}`}>
            {category}
          </span>
        </div>

        <div className="flex flex-col gap-2 mb-4">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Calendar className="w-3.5 h-3.5 text-primary/60" />
            <span>{date}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <MapPin className="w-3.5 h-3.5 text-primary/60" />
            <span className="truncate">{location}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Users className="w-3.5 h-3.5 text-primary/60" />
            <span>{attendees.toLocaleString()} attending</span>
          </div>
        </div>

        <button
          onClick={(e) => { e.stopPropagation(); onRegister(); }}
          className="w-full py-2.5 rounded-xl text-sm font-semibold bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-200 flex items-center justify-center gap-2 group/btn btn-press"
        >
          Register Now
          <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform duration-150" />
        </button>
      </div>
    </div>
  );
}
