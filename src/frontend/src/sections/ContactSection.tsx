import { SectionWrapper } from "@/components/SectionWrapper";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";
import { useState } from "react";

// ── Contact Details ──────────────────────────────────────────────────────────

const CONTACT_DETAILS = [
  {
    id: "phone",
    label: "Phone",
    value: "+1 (800) 832-4867",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.14 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.05 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21 16.92z" />
      </svg>
    ),
  },
  {
    id: "email",
    label: "Email",
    value: "hello@techcore.io",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-10 7L2 7" />
      </svg>
    ),
  },
  {
    id: "address",
    label: "Office",
    value: "350 Market Street, Suite 1400\nSan Francisco, CA 94105",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
  {
    id: "hours",
    label: "Business Hours",
    value: "Mon – Fri: 8:00am – 6:00pm PT\nEmergency Support: 24/7",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
];

const SERVICES_OPTIONS = [
  { value: "networking", label: "Networking" },
  { value: "cloud", label: "Cloud Solutions" },
  { value: "security", label: "Cybersecurity" },
  { value: "server", label: "Server Management" },
  { value: "datacenter", label: "Data Center Setup" },
  { value: "consulting", label: "IT Consulting" },
  { value: "other", label: "Other" },
];

// ── Contact Form ─────────────────────────────────────────────────────────────

type FormState = {
  name: string;
  email: string;
  company: string;
  service: string;
  message: string;
};

const EMPTY_FORM: FormState = {
  name: "",
  email: "",
  company: "",
  service: "",
  message: "",
};

const inputClass =
  "w-full px-4 py-2.5 rounded-lg bg-muted/40 border border-border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-colors duration-200";

function ContactForm() {
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSubmitted(true);
    }, 1400);
  };

  if (submitted) {
    return (
      <div
        data-ocid="contact-success"
        className="surface-elevated rounded-xl p-8 flex flex-col items-center justify-center text-center py-16 min-h-[420px]"
      >
        <div className="w-16 h-16 rounded-full bg-accent/15 border border-accent/30 flex items-center justify-center mx-auto mb-6 glow-accent">
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-accent"
            aria-hidden="true"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <h3 className="text-2xl font-display font-bold text-foreground mb-3">
          Message Received!
        </h3>
        <p className="text-muted-foreground max-w-xs leading-relaxed">
          Thank you for reaching out. Our team will review your message and
          respond within one business day.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="surface-elevated rounded-xl p-6 md:p-8 space-y-5"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label
            htmlFor="cf-name"
            className="text-sm font-medium text-foreground"
          >
            Full Name <span className="text-accent">*</span>
          </label>
          <input
            id="cf-name"
            data-ocid="contact-name"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Alex Johnson"
            className={inputClass}
          />
        </div>
        <div className="space-y-1.5">
          <label
            htmlFor="cf-email"
            className="text-sm font-medium text-foreground"
          >
            Business Email <span className="text-accent">*</span>
          </label>
          <input
            id="cf-email"
            type="email"
            data-ocid="contact-email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="alex@company.com"
            className={inputClass}
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="cf-company"
          className="text-sm font-medium text-foreground"
        >
          Company Name
        </label>
        <input
          id="cf-company"
          data-ocid="contact-company"
          value={form.company}
          onChange={(e) => setForm({ ...form, company: e.target.value })}
          placeholder="Acme Corp"
          className={inputClass}
        />
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="cf-service"
          className="text-sm font-medium text-foreground"
        >
          Service Interest
        </label>
        <div className="relative">
          <select
            id="cf-service"
            data-ocid="contact-service"
            value={form.service}
            onChange={(e) => setForm({ ...form, service: e.target.value })}
            className={cn(inputClass, "appearance-none pr-10 cursor-pointer")}
          >
            <option value="">Select a service...</option>
            {SERVICES_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M3 5l4 4 4-4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="cf-message"
          className="text-sm font-medium text-foreground"
        >
          Message <span className="text-accent">*</span>
        </label>
        <textarea
          id="cf-message"
          data-ocid="contact-message"
          required
          rows={5}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Tell us about your project, infrastructure challenges, and goals..."
          className={cn(inputClass, "resize-none")}
        />
      </div>

      <Button
        type="submit"
        data-ocid="contact-submit"
        disabled={sending}
        className="w-full gradient-primary text-white border-0 glow-accent-hover hover:shadow-[0_0_28px_oklch(var(--accent)/0.5)] transition-all duration-300 font-semibold py-5 text-base"
      >
        {sending ? (
          <span className="flex items-center justify-center gap-2">
            <svg
              className="animate-spin h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="3"
                className="opacity-20"
              />
              <path
                d="M12 2a10 10 0 0 1 10 10"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
            Sending…
          </span>
        ) : (
          "Send Message"
        )}
      </Button>
    </form>
  );
}

// ── Contact Details Panel ─────────────────────────────────────────────────────

function ContactDetails() {
  return (
    <div
      className="rounded-xl p-6 md:p-8 h-full flex flex-col gap-6"
      style={{
        background:
          "linear-gradient(145deg, oklch(var(--card)) 0%, oklch(var(--muted)/0.4) 100%)",
        border: "1px solid oklch(var(--accent)/0.25)",
        boxShadow:
          "0 0 0 1px oklch(var(--border)/0.4), 0 8px 32px oklch(var(--accent)/0.08)",
      }}
    >
      {/* Decorative map pin */}
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-lg bg-accent/15 border border-accent/30 flex items-center justify-center text-accent shrink-0">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
        </div>
        <div>
          <div className="text-sm font-semibold text-foreground">
            TechCore HQ
          </div>
          <div className="text-xs text-muted-foreground">San Francisco, CA</div>
        </div>
      </div>

      <div className="w-full h-px bg-border/50" />

      <div className="space-y-5 flex-1">
        {CONTACT_DETAILS.map((item) => (
          <div key={item.id} className="flex gap-4">
            <div className="w-9 h-9 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center text-accent shrink-0 mt-0.5">
              {item.icon}
            </div>
            <div className="min-w-0">
              <div className="text-xs text-muted-foreground font-medium uppercase tracking-wide mb-0.5">
                {item.label}
              </div>
              <div className="text-sm text-foreground whitespace-pre-line leading-relaxed">
                {item.value}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="w-full h-px bg-border/50" />

      {/* Response time badge */}
      <div className="flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-accent animate-pulse shrink-0" />
        <span className="text-xs text-muted-foreground">
          Typical response time:{" "}
          <span className="text-foreground font-medium">under 4 hours</span>
        </span>
      </div>
    </div>
  );
}

// ── Main Section ──────────────────────────────────────────────────────────────

export function ContactSection() {
  const { ref: leftRef, isVisible: leftVisible } =
    useScrollAnimation<HTMLDivElement>({ threshold: 0.1 });
  const { ref: rightRef, isVisible: rightVisible } =
    useScrollAnimation<HTMLDivElement>({ threshold: 0.1 });

  return (
    <SectionWrapper id="contact" variant="default" animate={false}>
      {/* Heading */}
      <div className="text-center mb-12 md:mb-16 space-y-4">
        <Badge
          variant="outline"
          className="border-accent/40 text-accent bg-accent/10 uppercase tracking-widest text-xs font-semibold"
        >
          Get In Touch
        </Badge>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground leading-tight">
          Let's Build Something{" "}
          <span className="gradient-text">Extraordinary</span>
        </h2>
        <p className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
          Ready to modernize your infrastructure? Share your project details and
          we'll provide a complimentary assessment and a clear path forward.
        </p>
      </div>

      {/* Two-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-10 items-start">
        {/* Form — left (wider) */}
        <div
          ref={leftRef}
          className={cn(
            "lg:col-span-3 transition-all duration-700",
            leftVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10",
          )}
        >
          <ContactForm />
        </div>

        {/* Contact details — right */}
        <div
          ref={rightRef}
          style={{ transitionDelay: "120ms" }}
          className={cn(
            "lg:col-span-2 transition-all duration-700",
            rightVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10",
          )}
        >
          <ContactDetails />
        </div>
      </div>
    </SectionWrapper>
  );
}
