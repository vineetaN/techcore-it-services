import { SectionWrapper } from "@/components/SectionWrapper";
import { useAnimatedCounter } from "@/hooks/useAnimatedCounter";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";
import {
  Award,
  BadgeCheck,
  BarChart3,
  Clock,
  Server,
  ShieldCheck,
  Users,
  Zap,
} from "lucide-react";

// ── Stat block ────────────────────────────────────────────────────────────────

interface StatProps {
  end: number;
  suffix: string;
  label: string;
  icon: React.ReactNode;
  delay: number;
}

function StatBlock({ end, suffix, label, icon, delay }: StatProps) {
  const { count, ref } = useAnimatedCounter({ end, duration: 1800 });
  const { ref: animRef, isVisible } = useScrollAnimation<HTMLDivElement>();

  // Merge the two refs
  const setRefs = (el: HTMLDivElement | null) => {
    (ref as React.MutableRefObject<HTMLDivElement | null>).current = el;
    (animRef as React.MutableRefObject<HTMLDivElement | null>).current = el;
  };

  return (
    <div
      ref={setRefs}
      data-ocid="stat-block"
      style={{ transitionDelay: `${delay}ms` }}
      className={cn(
        "relative flex flex-col items-center text-center p-6 md:p-8 rounded-2xl surface-elevated glow-accent-hover",
        "transition-all duration-700",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
      )}
    >
      {/* Icon badge */}
      <div className="mb-4 flex items-center justify-center w-12 h-12 rounded-xl gradient-primary text-primary-foreground shadow-lg">
        {icon}
      </div>

      {/* Animated number */}
      <div className="font-display text-5xl md:text-6xl font-bold gradient-text tabular-nums leading-none mb-2">
        {count}
        {suffix}
      </div>

      {/* Label */}
      <p className="text-muted-foreground text-sm md:text-base leading-snug max-w-[140px]">
        {label}
      </p>

      {/* Subtle glow orb */}
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-2xl pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, oklch(var(--accent) / 0.06) 0%, transparent 70%)",
        }}
      />
    </div>
  );
}

// ── Feature card ──────────────────────────────────────────────────────────────

interface FeatureProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay: number;
}

function FeatureCard({ icon, title, description, delay }: FeatureProps) {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();

  return (
    <div
      ref={ref}
      data-ocid="feature-card"
      style={{ transitionDelay: `${delay}ms` }}
      className={cn(
        "flex gap-4 p-6 rounded-2xl surface-interactive group",
        "transition-all duration-700",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
      )}
    >
      <div className="flex-shrink-0 flex items-center justify-center w-11 h-11 rounded-xl bg-primary/10 text-primary border border-primary/20 group-hover:bg-primary/20 transition-colors duration-300">
        {icon}
      </div>
      <div className="min-w-0">
        <h3 className="font-display font-bold text-foreground mb-1 text-lg leading-tight">
          {title}
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
}

// ── Section heading ───────────────────────────────────────────────────────────

function SectionHeading() {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={cn(
        "text-center max-w-2xl mx-auto mb-14 transition-all duration-700",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6",
      )}
    >
      <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-accent mb-3">
        Why Choose Us
      </span>
      <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
        Built for <span className="gradient-text">Enterprise Scale</span>
      </h2>
      <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
        Trusted by leading organizations across industries — we deliver
        resilient infrastructure, certified expertise, and round-the-clock
        support that keeps your business moving.
      </p>
    </div>
  );
}

// ── Stats data ────────────────────────────────────────────────────────────────

const STATS: StatProps[] = [
  {
    end: 15,
    suffix: "+",
    label: "Years of Experience",
    icon: <Award className="w-5 h-5" />,
    delay: 0,
  },
  {
    end: 200,
    suffix: "+",
    label: "Enterprise Clients",
    icon: <Users className="w-5 h-5" />,
    delay: 100,
  },
  {
    end: 99,
    suffix: ".9%",
    label: "Uptime SLA Guarantee",
    icon: <Server className="w-5 h-5" />,
    delay: 200,
  },
  {
    end: 24,
    suffix: "/7",
    label: "Expert Support",
    icon: <Clock className="w-5 h-5" />,
    delay: 300,
  },
];

// ── Feature data ──────────────────────────────────────────────────────────────

const FEATURES: FeatureProps[] = [
  {
    icon: <BadgeCheck className="w-5 h-5" />,
    title: "Expert Team",
    description:
      "Our senior engineers bring decades of combined experience in enterprise IT, ensuring every deployment meets the highest standards.",
    delay: 0,
  },
  {
    icon: <ShieldCheck className="w-5 h-5" />,
    title: "Certified Engineers",
    description:
      "Industry-recognized certifications across Cisco, AWS, Microsoft Azure, and cybersecurity disciplines guarantee best-practice delivery.",
    delay: 100,
  },
  {
    icon: <Zap className="w-5 h-5" />,
    title: "Rapid Response",
    description:
      "Critical incidents receive a 15-minute acknowledgment and a dedicated response team so downtime never becomes a disaster.",
    delay: 200,
  },
  {
    icon: <BarChart3 className="w-5 h-5" />,
    title: "Scalable Solutions",
    description:
      "From startup to enterprise, our infrastructure grows with your business — without re-architecting what already works.",
    delay: 300,
  },
];

// ── Main section ──────────────────────────────────────────────────────────────

export function WhyChooseUsSection() {
  return (
    <SectionWrapper id="why-choose-us" variant="muted" animate={false}>
      <SectionHeading />

      {/* Stats grid — 2×2 on mobile, 4-col on desktop */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-16">
        {STATS.map((stat) => (
          <StatBlock key={stat.label} {...stat} />
        ))}
      </div>

      {/* Divider */}
      <div aria-hidden="true" className="h-px w-full bg-border/40 mb-16" />

      {/* Feature highlights — 1-col mobile, 2-col desktop */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
        {FEATURES.map((feature) => (
          <FeatureCard key={feature.title} {...feature} />
        ))}
      </div>
    </SectionWrapper>
  );
}
