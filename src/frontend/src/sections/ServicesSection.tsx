import { SectionWrapper } from "@/components/SectionWrapper";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";

interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const services: Service[] = [
  {
    id: "networking",
    title: "Networking Infrastructure",
    description:
      "Design, deploy, and manage enterprise-grade network architectures built for speed, reliability, and scale. From LAN/WAN to SD-WAN, we ensure your connectivity never falters.",
    icon: (
      <svg
        width="48"
        height="48"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect
          x="4"
          y="20"
          width="8"
          height="8"
          rx="2"
          stroke="currentColor"
          strokeWidth="2"
        />
        <rect
          x="20"
          y="4"
          width="8"
          height="8"
          rx="2"
          stroke="currentColor"
          strokeWidth="2"
        />
        <rect
          x="36"
          y="20"
          width="8"
          height="8"
          rx="2"
          stroke="currentColor"
          strokeWidth="2"
        />
        <rect
          x="20"
          y="36"
          width="8"
          height="8"
          rx="2"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle cx="24" cy="24" r="5" stroke="currentColor" strokeWidth="2" />
        <line
          x1="12"
          y1="24"
          x2="19"
          y2="24"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="29"
          y1="24"
          x2="36"
          y2="24"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="24"
          y1="12"
          x2="24"
          y2="19"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="24"
          y1="29"
          x2="24"
          y2="36"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: "cloud",
    title: "Cloud Solutions",
    description:
      "Seamlessly migrate, optimize, and manage your workloads across public, private, and hybrid cloud environments. We maximize performance while minimizing infrastructure costs.",
    icon: (
      <svg
        width="48"
        height="48"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M34 32H14C9.58 32 6 28.42 6 24C6 19.93 8.98 16.58 12.9 16.1C14.04 12.57 17.32 10 21.2 10C25.68 10 29.33 13.37 29.86 17.71C32.84 18.06 35.14 20.59 35.14 23.66C35.14 23.78 35.13 23.89 35.13 24H36C38.76 24 41 26.24 41 29C41 31.76 38.76 34 36 34"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <polyline
          points="20,38 24,34 28,38"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line
          x1="24"
          y1="34"
          x2="24"
          y2="44"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    description:
      "Protect your digital assets with multi-layered security frameworks, threat intelligence, and 24/7 monitoring. We detect, respond, and neutralize threats before they impact your business.",
    icon: (
      <svg
        width="48"
        height="48"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M24 4L8 10V22C8 31.94 15.06 41.14 24 44C32.94 41.14 40 31.94 40 22V10L24 4Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <polyline
          points="16,23 21,28 32,18"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "server",
    title: "Server Management",
    description:
      "End-to-end server provisioning, configuration, patching, and performance tuning across on-premise and cloud environments. We keep your critical systems running at peak efficiency.",
    icon: (
      <svg
        width="48"
        height="48"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect
          x="6"
          y="8"
          width="36"
          height="10"
          rx="2"
          stroke="currentColor"
          strokeWidth="2"
        />
        <rect
          x="6"
          y="22"
          width="36"
          height="10"
          rx="2"
          stroke="currentColor"
          strokeWidth="2"
        />
        <rect
          x="6"
          y="36"
          width="36"
          height="6"
          rx="2"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle cx="38" cy="13" r="2" fill="currentColor" />
        <circle cx="38" cy="27" r="2" fill="currentColor" />
        <line
          x1="12"
          y1="13"
          x2="22"
          y2="13"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="12"
          y1="27"
          x2="22"
          y2="27"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: "datacenter",
    title: "Data Center Setup",
    description:
      "Complete data center design and deployment services — from rack layout and power planning to cooling systems and redundancy architecture. Built to enterprise standards from day one.",
    icon: (
      <svg
        width="48"
        height="48"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect
          x="6"
          y="6"
          width="16"
          height="36"
          rx="2"
          stroke="currentColor"
          strokeWidth="2"
        />
        <rect
          x="26"
          y="6"
          width="16"
          height="36"
          rx="2"
          stroke="currentColor"
          strokeWidth="2"
        />
        <line
          x1="10"
          y1="14"
          x2="18"
          y2="14"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="10"
          y1="20"
          x2="18"
          y2="20"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="10"
          y1="26"
          x2="18"
          y2="26"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="10"
          y1="32"
          x2="18"
          y2="32"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="30"
          y1="14"
          x2="38"
          y2="14"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="30"
          y1="20"
          x2="38"
          y2="20"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="30"
          y1="26"
          x2="38"
          y2="26"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="30"
          y1="32"
          x2="38"
          y2="32"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: "consulting",
    title: "IT Consulting",
    description:
      "Strategic technology advisory for businesses navigating digital transformation. We align your IT investments with business outcomes through roadmapping, audits, and architecture reviews.",
    icon: (
      <svg
        width="48"
        height="48"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <circle cx="24" cy="16" r="8" stroke="currentColor" strokeWidth="2" />
        <path
          d="M8 42C8 34.27 15.16 28 24 28C32.84 28 40 34.27 40 42"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="24"
          y1="35"
          x2="24"
          y2="42"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="20"
          y1="39"
          x2="28"
          y2="39"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

function ServiceCard({
  service,
  index,
  isVisible,
}: {
  service: Service;
  index: number;
  isVisible: boolean;
}) {
  return (
    <article
      data-ocid={`service-card-${service.id}` as string}
      className={cn(
        "surface-interactive rounded-xl p-6 md:p-8 flex flex-col gap-5 group cursor-pointer",
        "transition-all duration-300 ease-out",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
      )}
      style={{
        transitionDelay: isVisible ? `${index * 80}ms` : "0ms",
      }}
    >
      {/* Icon */}
      <div
        className={cn(
          "w-14 h-14 flex items-center justify-center rounded-lg",
          "bg-primary/10 text-primary",
          "transition-colors duration-200",
          "group-hover:bg-accent/15 group-hover:text-accent",
        )}
      >
        {service.icon}
      </div>

      {/* Content */}
      <div className="flex flex-col gap-2 flex-1">
        <h3 className="text-foreground font-display text-lg font-bold leading-snug">
          {service.title}
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">
          {service.description}
        </p>
      </div>

      {/* CTA */}
      <a
        href="#contact"
        data-ocid={`service-learn-more-${service.id}` as string}
        className={cn(
          "inline-flex items-center gap-1 text-sm font-medium",
          "text-primary transition-colors duration-200",
          "group-hover:text-accent",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded",
        )}
        aria-label={`Learn more about ${service.title}`}
      >
        Learn More
        <span
          className="transition-transform duration-200 group-hover:translate-x-1"
          aria-hidden="true"
        >
          →
        </span>
      </a>
    </article>
  );
}

export function ServicesSection() {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>({
    threshold: 0.05,
    rootMargin: "0px 0px -40px 0px",
  });

  return (
    <SectionWrapper id="services" variant="muted" animate>
      {/* Heading */}
      <div
        ref={ref}
        className={cn(
          "text-center mb-12 md:mb-16 transition-all duration-700",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6",
        )}
      >
        <span
          className={cn(
            "inline-block text-xs font-semibold tracking-widest uppercase",
            "text-accent mb-3",
          )}
        >
          What We Do
        </span>
        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
          Our <span className="gradient-text">Services</span>
        </h2>
        <p className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
          From foundational networking to cutting-edge cloud architecture — we
          deliver comprehensive IT infrastructure solutions tailored for
          enterprise growth.
        </p>
      </div>

      {/* Grid */}
      <ul
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 list-none p-0 m-0"
        aria-label="Our services"
      >
        {services.map((service, index) => (
          <li key={service.id} className="list-none">
            <ServiceCard
              service={service}
              index={index}
              isVisible={isVisible}
            />
          </li>
        ))}
      </ul>
    </SectionWrapper>
  );
}
