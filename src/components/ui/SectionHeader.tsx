import type { ReactNode } from "react";
import InView from "@/components/ui/InView";
import { cn } from "@/lib/utils";

type Props = {
  /** Small label above the heading. A string uses the chosen `eyebrowStyle`; pass a node for something custom. */
  eyebrow?: ReactNode;
  eyebrowStyle?: "dot" | "badge";
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
  titleClassName?: string;
  descriptionClassName?: string;
};

/**
 * Standard section header — eyebrow (12px) heading (8px) description.
 * Spacing comes from `.section-head` in globals.css, so every section matches.
 */
export default function SectionHeader({
  eyebrow,
  eyebrowStyle = "dot",
  title,
  description,
  align = "left",
  className,
  titleClassName,
  descriptionClassName,
}: Props) {
  return (
    <InView className={cn("section-head reveal", className)} data-align={align}>
      {eyebrow != null &&
        (typeof eyebrow === "string" ? (
          <p className={eyebrowStyle === "badge" ? "section-badge" : "section-eyebrow"}>{eyebrow}</p>
        ) : (
          eyebrow
        ))}
      <h2 className={cn("heading-section", titleClassName)}>{title}</h2>
      {description != null && <p className={cn("text-lead", descriptionClassName)}>{description}</p>}
    </InView>
  );
}
