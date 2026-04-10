import { SectionWrapper } from "@/components/SectionWrapper";
import { Badge } from "@/components/ui/badge";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";

// ── Differentiators ──────────────────────────────────────────────────────────

const DIFFERENTIATORS = [
  {
    label: "ISO 27001 Certified",
    detail: "Internationally recognised information security management",
  },
  {
    label: "Microsoft Gold Partner",
    detail: "Highest tier partner for Azure, M365 & hybrid deployments",
  },
  {
    label: "AWS Advanced Tier",
    detail: "Proven competency in cloud architecture and migration",
  },
  {
    label: "ITIL Framework Practitioner",
    detail: "Service delivery aligned to industry best practices",
  },
];

// ── Check icon ────────────────────────────────────────────────────────────────

function CheckIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      className="shrink-0 mt-0.5"
    >
      <circle
        cx="9"
        cy="9"
        r="8.5"
        stroke="currentColor"
        strokeWidth="1.2"
        className="text-accent/50"
      />
      <polyline
        points="5.5 9 8 11.5 12.5 6.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-accent"
      />
    </svg>
  );
}

// ── About Section ─────────────────────────────────────────────────────────────

export function AboutSection() {
  const { ref: textRef, isVisible: textVisible } =
    useScrollAnimation<HTMLDivElement>({ threshold: 0.12 });
  const { ref: visualRef, isVisible: visualVisible } =
    useScrollAnimation<HTMLDivElement>({ threshold: 0.12 });

  return (
    <SectionWrapper id="about" variant="muted" animate={false}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20 items-center">
        {/* ── Left: Text ─────────────────────────────────────────── */}
        <div
          ref={textRef}
          className={cn(
            "transition-all duration-700 ease-out",
            textVisible
              ? "opacity-100 translate-x-0"
              : "opacity-0 -translate-x-10",
          )}
        >
          <Badge
            variant="outline"
            className="border-accent/40 text-accent bg-accent/10 uppercase tracking-widest text-xs font-semibold mb-5"
          >
            Our Story
          </Badge>

          {/* Gradient-border left accent */}
          <div className="pl-5 border-l-2 border-transparent bg-gradient-to-b from-primary/70 via-accent/50 to-transparent [border-image:linear-gradient(to_bottom,oklch(0.65_0.14_260),oklch(0.72_0.18_190),transparent)_1] mb-8">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground leading-tight mb-4">
              About <span className="gradient-text">TechCore</span>
            </h2>
            <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
              Empowering enterprises through intelligent, resilient, and
              future-ready IT infrastructure.
            </p>
          </div>

          <div className="space-y-4 text-muted-foreground leading-relaxed text-sm md:text-base mb-8">
            <p>
              Founded in 2008 and headquartered in San Francisco, TechCore has
              spent over two decades engineering enterprise-grade IT
              infrastructure for organisations that cannot afford to stand
              still. From Fortune 500 corporations to ambitious SMEs, we deliver
              end-to-end solutions that underpin mission-critical operations.
            </p>
            <p>
              Our team of 200+ certified engineers combines deep technical
              expertise with a vendor-neutral philosophy — recommending the
              right technology for each challenge, not the most profitable
              option for us. Every engagement is underpinned by rigorous SLA
              commitments, proactive monitoring, and a 24/7 support model that
              has earned us a client retention rate above 94%.
            </p>
            <p>
              Whether you are migrating to the cloud, hardening your security
              posture, or designing a new data center from the ground up,
              TechCore provides the certified expertise and enterprise-proven
              processes to get it done right the first time.
            </p>
          </div>

          {/* Differentiators */}
          <ul
            className="space-y-3"
            aria-label="Key certifications and partnerships"
          >
            {DIFFERENTIATORS.map((item) => (
              <li
                key={item.label}
                className="flex items-start gap-3 group"
                data-ocid="about-differentiator"
              >
                <CheckIcon />
                <div className="min-w-0">
                  <span className="font-semibold text-foreground text-sm block">
                    {item.label}
                  </span>
                  <span className="text-muted-foreground text-xs leading-relaxed">
                    {item.detail}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* ── Right: Visual ──────────────────────────────────────── */}
        <div
          ref={visualRef}
          className={cn(
            "relative transition-all duration-700 ease-out delay-150",
            visualVisible
              ? "opacity-100 translate-x-0"
              : "opacity-0 translate-x-10",
          )}
        >
          {/* Decorative glow behind image */}
          <div
            className="absolute -inset-4 rounded-2xl bg-gradient-to-br from-primary/15 via-accent/10 to-transparent blur-2xl pointer-events-none"
            aria-hidden="true"
          />

          {/* Image card */}
          <div className="relative rounded-2xl overflow-hidden surface-elevated ring-1 ring-border/30">
            <img
              src="/assets/generated/about-infrastructure-visual.dim_800x600.jpg"
              alt="TechCore enterprise infrastructure illustration"
              className="w-full h-auto object-cover object-center"
              loading="lazy"
            />

            {/* Subtle overlay to blend with dark theme */}
            <div
              className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent pointer-events-none"
              aria-hidden="true"
            />

            {/* Floating stat badge */}
            <div
              className="absolute bottom-5 left-5 right-5 flex gap-3"
              aria-hidden="true"
            >
              {[
                { value: "20+", label: "Years" },
                { value: "500+", label: "Clients" },
                { value: "200+", label: "Engineers" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="flex-1 surface-elevated backdrop-blur-sm rounded-xl px-3 py-2.5 text-center border border-border/60"
                >
                  <div className="text-lg font-display font-bold gradient-text leading-none mb-0.5">
                    {stat.value}
                  </div>
                  <div className="text-xs text-muted-foreground font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Corner accent dots */}
          <div
            className="absolute -top-3 -right-3 w-6 h-6 rounded-full bg-accent/30 glow-accent"
            aria-hidden="true"
          />
          <div
            className="absolute -bottom-3 -left-3 w-4 h-4 rounded-full bg-primary/40"
            aria-hidden="true"
          />
        </div>
      </div>
    </SectionWrapper>
  );
}
