import { SectionWrapper } from "@/components/SectionWrapper";
import { Badge } from "@/components/ui/badge";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";

const TESTIMONIALS = [
  {
    name: "David Nguyen",
    jobTitle: "Chief Technology Officer",
    company: "Meridian Capital Group",
    initial: "D",
    quote:
      "TechCore's cloud migration strategy exceeded every expectation. They delivered a zero-downtime transition for our 300-server environment and reduced our infrastructure spend by 41%. Their team operates at a genuinely enterprise level.",
  },
  {
    name: "Laura Simmons",
    jobTitle: "IT Director",
    company: "Vertex Retail Solutions",
    initial: "L",
    quote:
      "We needed a partner who could modernize our network across 80 store locations without disrupting operations. TechCore executed a flawless SD-WAN rollout on time and on budget. The 24/7 support alone is worth every penny.",
  },
  {
    name: "James Okoro",
    jobTitle: "Head of Infrastructure",
    company: "Northbridge Healthcare Systems",
    initial: "J",
    quote:
      "Compliance in healthcare IT is unforgiving. TechCore not only built our HIPAA-compliant data center but also prepared us for our SOC 2 audit with weeks to spare. I wouldn't trust another firm with this level of responsibility.",
  },
];

function QuoteIcon() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className="text-accent/60 shrink-0"
    >
      <path
        d="M9 13.5C9 10.462 11.462 8 14.5 8H15v2h-.5C12.567 10 11 11.567 11 13.5V14h4v10H9V13.5ZM19 13.5C19 10.462 21.462 8 24.5 8H25v2h-.5C22.567 10 21 11.567 21 13.5V14h4v10h-6V13.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

function TestimonialCard({
  name,
  jobTitle,
  company,
  initial,
  quote,
  delay,
}: {
  name: string;
  jobTitle: string;
  company: string;
  initial: string;
  quote: string;
  delay: number;
}) {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>({
    threshold: 0.1,
  });

  return (
    <div
      ref={ref}
      data-ocid={`testimonial-card-${initial.toLowerCase()}`}
      style={{ transitionDelay: `${delay}ms` }}
      className={cn(
        "group surface-elevated rounded-xl p-6 flex flex-col gap-5 transition-all duration-500",
        "border-l-[3px] border-l-accent/70",
        "hover:shadow-[0_12px_32px_oklch(var(--accent)/0.18)] hover:border-l-accent",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10",
      )}
    >
      {/* Quote icon */}
      <QuoteIcon />

      {/* Quote text */}
      <p className="text-foreground/80 text-sm leading-relaxed flex-1">
        "{quote}"
      </p>

      {/* Author */}
      <div className="flex items-center gap-3 pt-4 border-t border-border/60">
        <div
          className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-white text-sm font-bold shrink-0 shadow-sm"
          aria-hidden="true"
        >
          {initial}
        </div>
        <div className="min-w-0">
          <div className="text-sm font-semibold text-foreground truncate">
            {name}
          </div>
          <div className="text-xs text-muted-foreground truncate">
            {jobTitle}
          </div>
          <div className="text-xs font-medium text-accent/80 truncate">
            {company}
          </div>
        </div>
      </div>
    </div>
  );
}

export function TestimonialsSection() {
  return (
    <SectionWrapper id="testimonials" variant="muted">
      {/* Heading */}
      <div className="text-center mb-12 md:mb-16 space-y-4">
        <Badge
          variant="outline"
          className="border-accent/40 text-accent bg-accent/10 uppercase tracking-widest text-xs font-semibold"
        >
          Client Stories
        </Badge>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground leading-tight">
          What Our <span className="gradient-text">Clients Say</span>
        </h2>
        <p className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
          Trusted by CTOs, IT directors, and infrastructure leads across
          finance, retail, and healthcare.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {TESTIMONIALS.map((t, i) => (
          <TestimonialCard key={t.name} {...t} delay={i * 120} />
        ))}
      </div>
    </SectionWrapper>
  );
}
