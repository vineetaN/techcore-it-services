import { SectionWrapper } from "@/components/SectionWrapper";
import { Badge } from "@/components/ui/badge";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

interface CaseStudy {
  id: string;
  industry: string;
  industryColor: string;
  gradientFrom: string;
  gradientTo: string;
  gradientVia?: string;
  title: string;
  client: string;
  description: string;
  metric: string;
  metricLabel: string;
}

const CASE_STUDIES: CaseStudy[] = [
  {
    id: "finance-network",
    industry: "Financial Services",
    industryColor: "text-accent",
    gradientFrom: "from-primary/60",
    gradientVia: "via-primary/30",
    gradientTo: "to-accent/40",
    title: "Enterprise Network Infrastructure Overhaul",
    client: "Regional Banking Group",
    description:
      "Redesigned the core network architecture for a 12-branch banking institution, eliminating single points of failure and implementing redundant fiber links. End-to-end encryption and zero-trust segmentation now protect all inter-branch traffic.",
    metric: "40%",
    metricLabel: "Cost Reduction",
  },
  {
    id: "retail-cloud",
    industry: "Retail & E-Commerce",
    industryColor: "text-chart-1",
    gradientFrom: "from-chart-1/60",
    gradientVia: "via-chart-2/30",
    gradientTo: "to-primary/40",
    title: "Hybrid Cloud Migration & Optimization",
    client: "National Retail Chain",
    description:
      "Migrated legacy on-premise ERP and inventory systems to a hybrid AWS/Azure architecture, enabling real-time stock visibility across 80+ retail locations. Auto-scaling policies cut infrastructure overhead during off-peak hours.",
    metric: "3×",
    metricLabel: "Faster Deployments",
  },
  {
    id: "healthcare-security",
    industry: "Healthcare",
    industryColor: "text-accent",
    gradientFrom: "from-accent/50",
    gradientVia: "via-accent/25",
    gradientTo: "to-chart-3/40",
    title: "HIPAA-Compliant Cybersecurity Framework",
    client: "Multi-Site Medical Center",
    description:
      "Implemented a comprehensive security posture across 6 hospital campuses including SIEM deployment, endpoint detection and response, and staff phishing awareness training. Achieved full HIPAA audit compliance within 90 days.",
    metric: "99.8%",
    metricLabel: "Threat Detection Rate",
  },
  {
    id: "manufacturing-datacenter",
    industry: "Manufacturing",
    industryColor: "text-chart-5",
    gradientFrom: "from-chart-5/60",
    gradientVia: "via-secondary/30",
    gradientTo: "to-chart-4/40",
    title: "Data Center Modernization & Edge Rollout",
    client: "Global Manufacturing Corp",
    description:
      "Replaced aging on-premise data center with a hyper-converged infrastructure solution, adding edge computing nodes at 5 production floors to reduce latency for real-time telemetry. Full migration achieved with zero production downtime.",
    metric: "60%",
    metricLabel: "Latency Reduction",
  },
];

interface CaseStudyCardProps {
  study: CaseStudy;
  index: number;
  sectionVisible: boolean;
}

function CaseStudyCard({ study, index, sectionVisible }: CaseStudyCardProps) {
  return (
    <article
      data-ocid={`case-study-card-${study.id}`}
      className={cn(
        "group surface-interactive rounded-xl overflow-hidden flex flex-col",
        "transition-all duration-500",
        sectionVisible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-8",
      )}
      style={{ transitionDelay: sectionVisible ? `${index * 100}ms` : "0ms" }}
    >
      {/* Gradient top band */}
      <div
        className={cn(
          "relative h-36 bg-gradient-to-br overflow-hidden",
          study.gradientFrom,
          study.gradientVia,
          study.gradientTo,
          "transition-transform duration-500 group-hover:scale-105",
        )}
        aria-hidden="true"
      >
        {/* Decorative grid overlay */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg,transparent,transparent 20px,rgba(255,255,255,0.08) 20px,rgba(255,255,255,0.08) 21px),repeating-linear-gradient(90deg,transparent,transparent 20px,rgba(255,255,255,0.08) 20px,rgba(255,255,255,0.08) 21px)",
          }}
        />
        {/* Metric badge overlay */}
        <div className="absolute bottom-3 right-4 text-right">
          <span className="text-3xl font-display font-bold text-white drop-shadow-lg">
            {study.metric}
          </span>
          <p className="text-xs text-white/80 font-body mt-0.5 drop-shadow">
            {study.metricLabel}
          </p>
        </div>
      </div>

      {/* Card body */}
      <div className="flex flex-col flex-1 p-6 gap-3">
        <div className="flex items-start justify-between gap-2">
          <Badge
            variant="secondary"
            className={cn(
              "text-xs font-body font-medium px-2.5 py-0.5 rounded-full",
              "bg-muted/60 border border-border/50",
              study.industryColor,
            )}
          >
            {study.industry}
          </Badge>
        </div>

        <h3 className="text-base md:text-lg font-display font-bold text-card-foreground leading-snug group-hover:text-primary transition-colors duration-200">
          {study.title}
        </h3>

        <p className="text-xs text-muted-foreground font-body uppercase tracking-wider">
          {study.client}
        </p>

        <p className="text-sm text-muted-foreground font-body leading-relaxed line-clamp-3 flex-1">
          {study.description}
        </p>

        <a
          href={`#case-study-${study.id}`}
          data-ocid={`case-study-link-${study.id}`}
          className={cn(
            "inline-flex items-center gap-1.5 mt-2 text-sm font-body font-medium",
            "text-accent hover:text-primary transition-colors duration-200",
            "group/link",
          )}
          onClick={(e) => e.preventDefault()}
        >
          View Case Study
          <ArrowRight
            className="w-4 h-4 transition-transform duration-200 group-hover/link:translate-x-1"
            aria-hidden="true"
          />
        </a>
      </div>
    </article>
  );
}

export function CaseStudiesSection() {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();

  return (
    <SectionWrapper id="case-studies" variant="default" animate={false}>
      {/* Section header */}
      <div
        ref={ref}
        className={cn(
          "text-center mb-14 transition-all duration-700",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6",
        )}
      >
        <span className="inline-block text-xs font-body font-semibold uppercase tracking-widest text-accent mb-3">
          Portfolio
        </span>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-4">
          Case <span className="gradient-text">Studies</span>
        </h2>
        <p className="text-base md:text-lg text-muted-foreground font-body max-w-2xl mx-auto">
          Real solutions, measurable results
        </p>
      </div>

      {/* Cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {CASE_STUDIES.map((study, index) => (
          <CaseStudyCard
            key={study.id}
            study={study}
            index={index}
            sectionVisible={isVisible}
          />
        ))}
      </div>
    </SectionWrapper>
  );
}
