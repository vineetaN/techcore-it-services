import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";

interface SectionWrapperProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  innerClassName?: string;
  animate?: boolean;
  variant?: "default" | "muted" | "card";
}

export function SectionWrapper({
  children,
  id,
  className,
  innerClassName,
  animate = true,
  variant = "default",
}: SectionWrapperProps) {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>();

  const bgVariants = {
    default: "bg-background",
    muted: "bg-muted/20",
    card: "bg-card",
  };

  return (
    <section
      id={id}
      ref={animate ? ref : undefined}
      className={cn(
        "py-20 md:py-28",
        bgVariants[variant],
        animate && "transition-all duration-700",
        animate &&
          (isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"),
        className,
      )}
    >
      <div className={cn("container mx-auto px-4 max-w-7xl", innerClassName)}>
        {children}
      </div>
    </section>
  );
}
