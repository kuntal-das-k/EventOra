import { useState } from "react";
import { X, ArrowRight, CheckCircle, DollarSign } from "lucide-react";

interface ProposalModalProps {
  open?: boolean;
  onClose?: () => void;
  eventTitle?: string;
}

export default function ProposalModal({
  open = false,
  onClose = () => {},
  eventTitle = "Tech Innovation Summit 2025",
}: ProposalModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [tier, setTier] = useState("gold");
  const [focused, setFocused] = useState<string | null>(null);
  const [form, setForm] = useState({
    company: "",
    budget: "",
    message: "",
  });

  if (!open) return null;

  const handleClose = () => {
    setSubmitted(false);
    setForm({ company: "", budget: "", message: "" });
    onClose();
  };

  const tiers = [
    { id: "bronze", label: "Bronze", amount: "$500–$1k", perks: "Logo on materials" },
    { id: "silver", label: "Silver", amount: "$1k–$5k", perks: "Booth + logo" },
    { id: "gold", label: "Gold", amount: "$5k–$10k", perks: "Stage time + booth" },
    { id: "platinum", label: "Platinum", amount: "$10k+", perks: "Full branding rights" },
  ];

  return (
    <div
      data-cmp="ProposalModal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={(e) => e.target === e.currentTarget && handleClose()}
    >
      <div className="absolute inset-0 bg-foreground/20 backdrop-blur-sm animate-fadeIn" />
      <div className="relative w-full max-w-lg bg-card rounded-3xl shadow-modal border border-border overflow-hidden animate-scaleIn">
        <div className="px-6 py-5 border-b border-border flex items-start justify-between">
          <div>
            <h2 className="text-base font-bold text-foreground">Send Sponsorship Proposal</h2>
            <p className="text-xs text-muted-foreground mt-0.5 truncate max-w-[320px]">For: {eventTitle}</p>
          </div>
          <button onClick={handleClose} className="w-8 h-8 rounded-full hover:bg-muted flex items-center justify-center transition-colors">
            <X className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>

        {!submitted ? (
          <div className="px-6 py-5 flex flex-col gap-5">
            {/* Tier selection */}
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Sponsorship Tier</p>
              <div className="flex gap-2">
                {tiers.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTier(t.id)}
                    className={`flex-1 py-3 px-2 rounded-xl border text-center transition-all duration-150 ${
                      tier === t.id
                        ? "border-primary bg-secondary text-secondary-foreground"
                        : "border-border bg-background text-muted-foreground hover:border-primary/40"
                    }`}
                  >
                    <p className={`text-xs font-bold ${tier === t.id ? "text-primary" : "text-foreground"}`}>{t.label}</p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">{t.amount}</p>
                  </button>
                ))}
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                {tiers.find((t) => t.id === tier)?.perks}
              </p>
            </div>

            {/* Company */}
            <div className="floating-label-group relative">
              <input
                id="company"
                type="text"
                value={form.company}
                placeholder=" "
                onFocus={() => setFocused("company")}
                onBlur={() => setFocused(null)}
                onChange={(e) => setForm((prev) => ({ ...prev, company: e.target.value }))}
                className={`w-full px-4 pt-6 pb-2 rounded-xl border bg-background text-sm text-foreground input-focus ${
                  focused === "company" ? "border-primary/60" : "border-border"
                }`}
              />
              <label htmlFor="company" className="absolute left-4 top-3 text-xs text-muted-foreground pointer-events-none transition-all duration-200">
                Company Name <span className="text-primary">*</span>
              </label>
            </div>

            {/* Budget */}
            <div className="floating-label-group relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
                <DollarSign className="w-3.5 h-3.5 text-muted-foreground" />
              </div>
              <input
                id="budget"
                type="number"
                value={form.budget}
                placeholder=" "
                onFocus={() => setFocused("budget")}
                onBlur={() => setFocused(null)}
                onChange={(e) => setForm((prev) => ({ ...prev, budget: e.target.value }))}
                className={`w-full pl-10 pr-4 pt-6 pb-2 rounded-xl border bg-background text-sm text-foreground input-focus ${
                  focused === "budget" ? "border-primary/60" : "border-border"
                }`}
              />
              <label htmlFor="budget" className="absolute left-10 top-3 text-xs text-muted-foreground pointer-events-none transition-all duration-200">
                Proposed Budget (USD) <span className="text-primary">*</span>
              </label>
            </div>

            {/* Message */}
            <div className="floating-label-group relative">
              <textarea
                id="message"
                value={form.message}
                placeholder=" "
                rows={3}
                onFocus={() => setFocused("message")}
                onBlur={() => setFocused(null)}
                onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                className={`w-full px-4 pt-6 pb-2 rounded-xl border bg-background text-sm text-foreground input-focus resize-none ${
                  focused === "message" ? "border-primary/60" : "border-border"
                }`}
              />
              <label htmlFor="message" className="absolute left-4 top-3 text-xs text-muted-foreground pointer-events-none transition-all duration-200">
                Proposal Message
              </label>
            </div>

            <button
              onClick={() => setSubmitted(true)}
              className="w-full py-3 rounded-xl text-sm font-semibold bg-gradient-primary text-primary-foreground hover:opacity-90 hover:scale-[1.02] transition-all duration-200 flex items-center justify-center gap-2 btn-press"
            >
              Submit Proposal
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="px-6 py-12 flex flex-col items-center text-center animate-scaleIn">
            <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mb-4">
              <CheckCircle className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-lg font-bold text-foreground mb-2">Proposal Sent!</h3>
            <p className="text-sm text-muted-foreground mb-6">The organizer will review your proposal and get back to you within 2–3 business days.</p>
            <button onClick={handleClose} className="px-6 py-2.5 rounded-xl text-sm font-semibold bg-gradient-primary text-primary-foreground hover:opacity-90 transition-all btn-press">
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
