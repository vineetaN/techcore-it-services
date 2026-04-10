import { SectionWrapper } from "@/components/SectionWrapper";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";

interface Partner {
  id: string;
  name: string;
  abbr: string;
  colorClass: string;
}

const PARTNERS: Partner[] = [
  {
    id: "microsoft",
    name: "Microsoft",
    abbr: "MSFT",
    colorClass: "text-chart-2",
  },
  {
    id: "aws",
    name: "Amazon Web Services",
    abbr: "AWS",
    colorClass: "text-accent",
  },
  { id: "cisco", name: "Cisco", abbr: "CISCO", colorClass: "text-chart-1" },
  {
    id: "dell",
    name: "Dell Technologies",
    abbr: "DELL",
    colorClass: "text-chart-5",
  },
  { id: "ibm", name: "IBM", abbr: "IBM", colorClass: "text-primary" },
  { id: "oracle", name: "Oracle", abbr: "ORC", colorClass: "text-chart-1" },
  {
    id: "hpe",
    name: "Hewlett Packard Enterprise",
    abbr: "HPE",
    colorClass: "text-chart-3",
  },
  { id: "vmware", name: "VMware", abbr: "VMW", colorClass: "text-accent" },
];

interface PartnerLogoProps {
  partner: Partner;
  index: number;
  sectionVisible: boolean;
}

function PartnerLogo({ partner, index, sectionVisible }: PartnerLogoProps) {
  return (
    <div
      data-ocid={`partner-logo-${partner.id}`}
      className={cn(
        "flex flex-col items-center justify-center gap-2",
        "h-[72px] rounded-lg border border-border/40 bg-card/40",
        "opacity-60",
        "transition-all duration-700",
        sectionVisible ? "opacity-60" : "opacity-0",
      )}
      style={{ transitionDelay: sectionVisible ? `${index * 75}ms` : "0ms" }}
      title={partner.name}
    >
      <span
        className={cn(
          "text-lg font-display font-bold tracking-widest leading-none",
          partner.colorClass,
        )}
      >
        {partner.abbr}
      </span>
      <span className="text-[10px] font-body text-muted-foreground/70 truncate max-w-[120px] text-center px-2">
        {partner.name}
      </span>
    </div>
  );
}

export function ClientsSection() {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();

  return (
    <SectionWrapper id="clients" variant="muted" animate={false}>
      {/* Section header */}
      <div
        ref={ref}
        className={cn(
          "text-center mb-12 transition-all duration-700",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6",
        )}
      >
        <span className="inline-block text-xs font-body font-semibold uppercase tracking-widest text-accent mb-3">
          Trusted Partners
        </span>
        <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
          Trusted by <span className="gradient-text">Industry Leaders</span>
        </h2>
        <p className="text-base text-muted-foreground font-body max-w-xl mx-auto">
          We build and maintain infrastructure alongside the world's most
          recognized technology brands and enterprise organizations.
        </p>
      </div>

      {/* Partners grid */}
      <div
        className="grid grid-cols-2 sm:grid-cols-4 gap-4"
        aria-label="Technology partners and clients"
      >
        {PARTNERS.map((partner, index) => (
          <PartnerLogo
            key={partner.id}
            partner={partner}
            index={index}
            sectionVisible={isVisible}
          />
        ))}
      </div>

      {/* Supporting text */}
      <p
        className={cn(
          "text-center text-xs text-muted-foreground/60 font-body mt-8 transition-all duration-700 delay-700",
          isVisible ? "opacity-100" : "opacity-0",
        )}
      >
        Certified partner and integrator for enterprise-grade solutions
      </p>
    </SectionWrapper>
  );
}
