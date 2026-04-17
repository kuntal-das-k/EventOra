import { useState } from "react";
import { X, Calendar, MapPin, Users, CheckCircle, ArrowRight } from "lucide-react";

interface RegistrationModalProps {
  open?: boolean;
  onClose?: () => void;
  eventTitle?: string;
  eventDate?: string;
  eventLocation?: string;
}

export default function RegistrationModal({
  open = false,
  onClose = () => {},
  eventTitle = "Tech Innovation Summit 2025",
  eventDate = "March 15, 2025",
  eventLocation = "San Francisco, CA",
}: RegistrationModalProps) {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    dietary: "",
  });
  const [focused, setFocused] = useState<string | null>(null);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
    } else {
      setSubmitted(true);
    }
  };

  const handleClose = () => {
    setStep(1);
    setSubmitted(false);
    setForm({ firstName: "", lastName: "", email: "", phone: "", dietary: "" });
    onClose();
  };

  const FloatingInput = ({
    id, label, type = "text", value, required = false
  }: { id: keyof typeof form; label: string; type?: string; value: string; required?: boolean }) => (
    <div className="floating-label-group relative">
      <input
        id={id}
        type={type}
        value={value}
        required={required}
        placeholder=" "
        onFocus={() => setFocused(id)}
        onBlur={() => setFocused(null)}
        onChange={(e) => setForm((prev) => ({ ...prev, [id]: e.target.value }))}
        className={`w-full px-4 pt-6 pb-2 rounded-xl border bg-background text-sm text-foreground transition-all duration-200 input-focus ${
          focused === id ? "border-primary/60" : "border-border"
        }`}
      />
      <label
        htmlFor={id}
        className="absolute left-4 top-3 text-xs text-muted-foreground pointer-events-none transition-all duration-200"
      >
        {label} {required && <span className="text-primary">*</span>}
      </label>
    </div>
  );

  return (
    <div
      data-cmp="RegistrationModal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={(e) => e.target === e.currentTarget && handleClose()}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-foreground/20 backdrop-blur-sm animate-fadeIn" />

      {/* Modal */}
      <div className="relative w-full max-w-md bg-card rounded-3xl shadow-modal border border-border overflow-hidden animate-scaleIn">
        {/* Header */}
        <div className="px-6 py-5 border-b border-border flex items-start justify-between">
          <div>
            <h2 className="text-base font-bold text-foreground">Event Registration</h2>
            <p className="text-xs text-muted-foreground mt-0.5">Fill in your details to secure your spot</p>
          </div>
          <button
            onClick={handleClose}
            className="w-8 h-8 rounded-full hover:bg-muted flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>

        {!submitted ? (
          <>
            {/* Event info */}
            <div className="px-6 py-4 bg-muted/50 border-b border-border">
              <p className="text-sm font-semibold text-foreground mb-2 line-clamp-1">{eventTitle}</p>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Calendar className="w-3.5 h-3.5 text-primary/70" />
                  <span>{eventDate}</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <MapPin className="w-3.5 h-3.5 text-primary/70" />
                  <span>{eventLocation}</span>
                </div>
              </div>
            </div>

            {/* Step indicator */}
            <div className="px-6 pt-4 flex items-center gap-2">
              <div className={`flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold transition-all duration-200 ${step >= 1 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>1</div>
              <div className={`flex-1 h-0.5 rounded-full transition-all duration-300 ${step >= 2 ? "bg-primary" : "bg-border"}`} />
              <div className={`flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold transition-all duration-200 ${step >= 2 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>2</div>
            </div>

            <form onSubmit={handleSubmit} className="px-6 py-4 flex flex-col gap-4">
              {step === 1 && (
                <div className="flex flex-col gap-3 animate-fadeIn">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Personal Info</p>
                  <div className="flex gap-3">
                    <FloatingInput id="firstName" label="First Name" value={form.firstName} required />
                    <FloatingInput id="lastName" label="Last Name" value={form.lastName} required />
                  </div>
                  <FloatingInput id="email" label="Email Address" type="email" value={form.email} required />
                  <FloatingInput id="phone" label="Phone Number" type="tel" value={form.phone} />
                </div>
              )}

              {step === 2 && (
                <div className="flex flex-col gap-3 animate-fadeIn">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Additional Details</p>
                  <FloatingInput id="dietary" label="Dietary Requirements (optional)" value={form.dietary} />
                  <div className="bg-secondary rounded-xl p-4">
                    <p className="text-sm font-medium text-foreground mb-1">Registration Summary</p>
                    <div className="flex flex-col gap-1 mt-2">
                      <div className="flex justify-between text-xs">
                        <span className="text-muted-foreground">Name</span>
                        <span className="text-foreground font-medium">{form.firstName} {form.lastName}</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-muted-foreground">Email</span>
                        <span className="text-foreground font-medium truncate max-w-[180px]">{form.email}</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-muted-foreground">Ticket</span>
                        <span className="text-foreground font-medium">General Admission — Free</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 rounded-xl text-sm font-semibold bg-gradient-primary text-primary-foreground hover:opacity-90 hover:scale-[1.02] transition-all duration-200 flex items-center justify-center gap-2 btn-press mt-1"
              >
                {step === 1 ? "Continue" : "Complete Registration"}
                <ArrowRight className="w-4 h-4" />
              </button>

              {step === 2 && (
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="w-full py-2 text-xs text-muted-foreground hover:text-foreground transition-colors"
                >
                  ← Back
                </button>
              )}
            </form>
          </>
        ) : (
          <div className="px-6 py-12 flex flex-col items-center text-center animate-scaleIn">
            <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mb-4">
              <CheckCircle className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-lg font-bold text-foreground mb-2">You're registered! 🎉</h3>
            <p className="text-sm text-muted-foreground mb-1">
              A confirmation has been sent to <span className="font-semibold text-foreground">{form.email}</span>
            </p>
            <p className="text-xs text-muted-foreground mb-6">See you at <span className="font-medium text-foreground">{eventTitle}</span></p>
            <button
              onClick={handleClose}
              className="px-6 py-2.5 rounded-xl text-sm font-semibold bg-gradient-primary text-primary-foreground hover:opacity-90 transition-all duration-200 btn-press"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
