import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";

// ── Tech grid SVG background ─────────────────────────────────────────────────

function TechGrid() {
  return (
    <svg
      className="absolute inset-0 w-full h-full animate-grid-fade pointer-events-none"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <pattern
          id="tech-grid"
          x="0"
          y="0"
          width="80"
          height="80"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 80 0 L 0 0 0 80"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.5"
            className="text-primary"
          />
        </pattern>
        <radialGradient id="grid-fade-mask" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="white" stopOpacity="1" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id="grid-mask">
          <rect width="100%" height="100%" fill="url(#grid-fade-mask)" />
        </mask>
      </defs>
      <rect
        width="100%"
        height="100%"
        fill="url(#tech-grid)"
        mask="url(#grid-mask)"
      />
    </svg>
  );
}

// ── Decorative animated circuit nodes ─────────────────────────────────────────

function CircuitNodes() {
  const nodes = [
    { id: "n1", cx: "15%", cy: "20%", r: 3, delay: "0s" },
    { id: "n2", cx: "82%", cy: "15%", r: 2, delay: "1s" },
    { id: "n3", cx: "70%", cy: "70%", r: 4, delay: "2s" },
    { id: "n4", cx: "22%", cy: "75%", r: 2.5, delay: "0.5s" },
    { id: "n5", cx: "55%", cy: "10%", r: 2, delay: "1.5s" },
  ];

  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    >
      {nodes.map((n) => (
        <circle
          key={n.id}
          cx={n.cx}
          cy={n.cy}
          r={n.r}
          className="fill-accent animate-pulse-glow"
          style={{
            animationDelay: n.delay,
            opacity: 0.35,
          }}
        />
      ))}
      {/* Connector lines */}
      <line
        x1="15%"
        y1="20%"
        x2="55%"
        y2="10%"
        stroke="currentColor"
        strokeWidth="0.4"
        strokeDasharray="6 4"
        className="text-accent"
        opacity="0.12"
      />
      <line
        x1="82%"
        y1="15%"
        x2="55%"
        y2="10%"
        stroke="currentColor"
        strokeWidth="0.4"
        strokeDasharray="6 4"
        className="text-primary"
        opacity="0.12"
      />
      <line
        x1="70%"
        y1="70%"
        x2="82%"
        y2="15%"
        stroke="currentColor"
        strokeWidth="0.4"
        strokeDasharray="6 4"
        className="text-accent"
        opacity="0.1"
      />
    </svg>
  );
}

// ── Stat pill ────────────────────────────────────────────────────────────────

function StatPill({
  value,
  label,
  delay,
}: { value: string; label: string; delay: string }) {
  return (
    <div
      className="flex flex-col items-center sm:items-start gap-0.5 animate-fade-in"
      style={{ animationDelay: delay, animationFillMode: "backwards" }}
    >
      <span className="text-2xl md:text-3xl font-display font-bold gradient-text leading-none">
        {value}
      </span>
      <span className="text-xs text-muted-foreground uppercase tracking-widest font-medium whitespace-nowrap">
        {label}
      </span>
    </div>
  );
}

// ── Scroll indicator ─────────────────────────────────────────────────────────

function ScrollIndicator() {
  return (
    <button
      type="button"
      aria-label="Scroll to services"
      data-ocid="hero-scroll-indicator"
      onClick={() =>
        document
          .getElementById("services")
          ?.scrollIntoView({ behavior: "smooth" })
      }
      className="flex flex-col items-center gap-1.5 text-muted-foreground hover:text-accent transition-colors duration-300 group"
    >
      <span className="text-[10px] uppercase tracking-[0.2em] font-medium">
        Scroll
      </span>
      <div className="w-5 h-8 rounded-full border border-muted-foreground/40 group-hover:border-accent/50 flex items-start justify-center pt-1.5 transition-colors duration-300">
        <div className="w-1 h-1.5 rounded-full bg-muted-foreground group-hover:bg-accent animate-scroll-bounce transition-colors duration-300" />
      </div>
    </button>
  );
}

// ── Trust badges ─────────────────────────────────────────────────────────────

const TRUST_BADGES = ["ISO 27001 Certified", "SOC 2 Type II", "99.99% SLA"];

function TrustBadge({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
      <svg
        width="13"
        height="13"
        viewBox="0 0 13 13"
        fill="none"
        aria-hidden="true"
      >
        <circle
          cx="6.5"
          cy="6.5"
          r="5.5"
          stroke="currentColor"
          strokeWidth="1"
          className="text-accent"
        />
        <polyline
          points="3.8 6.5 6 8.8 9.5 4"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-accent"
        />
      </svg>
      <span>{label}</span>
    </div>
  );
}

// ── Main HeroSection ─────────────────────────────────────────────────────────

export function HeroSection() {
  const { ref: statsRef, isVisible: statsVisible } =
    useScrollAnimation<HTMLDivElement>({ threshold: 0.2 });

  return (
    <section
      id="home"
      aria-label="Hero"
      className="relative min-h-[100svh] md:min-h-screen flex flex-col overflow-hidden bg-background"
    >
      {/* ── Background layers ── */}

      {/* Hero image */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <img
          src="/assets/generated/hero-infrastructure.dim_1600x900.jpg"
          alt=""
          className="w-full h-full object-cover object-center opacity-25"
        />
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/30 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/85 via-transparent to-background/70" />
      </div>

      {/* Tech grid */}
      <div className="absolute inset-0 z-[1]" aria-hidden="true">
        <TechGrid />
      </div>

      {/* Animated gradient orbs */}
      <div
        className="absolute inset-0 z-[2] overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -top-24 -left-24 w-[500px] h-[500px] rounded-full bg-primary/12 blur-[130px] animate-float-slow" />
        <div
          className="absolute top-1/3 -right-32 w-[420px] h-[420px] rounded-full bg-accent/8 blur-[120px] animate-float-slower"
          style={{ animationDelay: "3s" }}
        />
        <div
          className="absolute -bottom-16 left-1/3 w-[360px] h-[360px] rounded-full bg-primary/8 blur-[100px] animate-orb-drift"
          style={{ animationDelay: "6s" }}
        />
      </div>

      {/* Circuit accent nodes */}
      <div className="absolute inset-0 z-[3]" aria-hidden="true">
        <CircuitNodes />
      </div>

      {/* ── Content ── */}
      <div className="relative z-10 flex-1 flex flex-col">
        <div className="flex-1 flex items-center">
          <div className="container mx-auto px-4 max-w-7xl py-24 md:py-32 lg:py-40">
            <div className="max-w-3xl">
              {/* Badge */}
              <div
                className="animate-fade-in"
                style={{
                  animationDelay: "0ms",
                  animationFillMode: "backwards",
                }}
              >
                <Badge
                  variant="outline"
                  className="border-accent/40 text-accent bg-accent/10 uppercase tracking-widest text-xs font-semibold mb-6"
                >
                  Enterprise IT Infrastructure
                </Badge>
              </div>

              {/* Headline */}
              <h1
                className={cn(
                  "text-4xl sm:text-5xl md:text-6xl lg:text-[4.5rem] font-display font-bold text-foreground leading-[1.04] mb-6",
                  "animate-slide-up",
                )}
                style={{
                  animationDelay: "120ms",
                  animationFillMode: "backwards",
                }}
              >
                Powering <span className="gradient-text">Enterprise</span>
                <br />
                IT Infrastructure
              </h1>

              {/* Subheading */}
              <p
                className="text-muted-foreground text-lg md:text-xl leading-relaxed max-w-xl mb-10 animate-slide-up"
                style={{
                  animationDelay: "260ms",
                  animationFillMode: "backwards",
                }}
              >
                Secure, scalable, and resilient IT solutions — from network
                architecture and cloud migration to cybersecurity and data
                center design.
              </p>

              {/* CTAs */}
              <div
                className="flex flex-col sm:flex-row gap-4 mb-12 animate-fade-in"
                style={{
                  animationDelay: "400ms",
                  animationFillMode: "backwards",
                }}
              >
                <Button
                  type="button"
                  size="lg"
                  data-ocid="hero-cta-consultation"
                  onClick={() =>
                    document
                      .getElementById("contact")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="gradient-primary text-white border-0 shadow-glow-md hover:shadow-glow-lg transition-all duration-300 font-semibold text-base px-8"
                >
                  Get a Free Consultation
                </Button>
                <Button
                  type="button"
                  size="lg"
                  variant="outline"
                  data-ocid="hero-cta-services"
                  onClick={() =>
                    document
                      .getElementById("services")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="border-border/60 hover:border-accent/50 hover:text-accent transition-all duration-300 font-semibold text-base px-8"
                >
                  View Our Services
                </Button>
              </div>

              {/* Trust badges */}
              <div
                className="flex flex-wrap gap-5 animate-fade-in"
                style={{
                  animationDelay: "520ms",
                  animationFillMode: "backwards",
                }}
              >
                {TRUST_BADGES.map((b) => (
                  <TrustBadge key={b} label={b} />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── Stats strip ── */}
        <div
          ref={statsRef}
          className={cn(
            "relative z-10 border-t border-border/40 bg-card/50 backdrop-blur-md transition-all duration-700",
            statsVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-4",
          )}
        >
          <div className="container mx-auto px-4 max-w-7xl py-8">
            <div className="flex flex-wrap justify-center sm:justify-between gap-x-10 gap-y-6">
              <StatPill value="15+" label="Years of Experience" delay="0ms" />
              <div className="hidden sm:block w-px bg-border/40 self-stretch" />
              <StatPill value="500+" label="Enterprise Clients" delay="80ms" />
              <div className="hidden sm:block w-px bg-border/40 self-stretch" />
              <StatPill value="99.9%" label="Uptime Guarantee" delay="160ms" />
              <div className="hidden sm:block w-px bg-border/40 self-stretch" />
              <StatPill value="24/7" label="Expert Support" delay="240ms" />
            </div>
          </div>
        </div>

        {/* ── Scroll indicator ── */}
        <div className="absolute bottom-32 md:bottom-28 left-1/2 -translate-x-1/2 z-20 hidden md:flex">
          <ScrollIndicator />
        </div>
      </div>
    </section>
  );
}
