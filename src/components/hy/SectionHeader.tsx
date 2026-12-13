import { ReactNode } from "react";

interface SectionHeaderProps {
  /** Two-digit section index, e.g. "02". */
  index?: string;
  eyebrow: string;
  title: ReactNode;
  sub?: ReactNode;
  id?: string;
  as?: "h1" | "h2";
  size?: "xl" | "l" | "m";
  align?: "start" | "center";
  /** Optional element (usually a link) aligned to the header's end edge. */
  action?: ReactNode;
  className?: string;
}

const SectionHeader = ({
  index,
  eyebrow,
  title,
  sub,
  id,
  as: Tag = "h2",
  size = "m",
  align = "start",
  action,
  className = "",
}: SectionHeaderProps) => {
  const titleClass = size === "xl" ? "display-xl" : size === "l" ? "display-l" : "section-h2";
  const centered = align === "center";

  return (
    <div
      className={`flex flex-col gap-8 ${centered ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"} ${className}`}
    >
      <div className={`max-w-3xl ${centered ? "mx-auto" : ""}`} data-reveal>
        <p className={`eyebrow mb-6 ${centered ? "justify-center" : ""}`}>
          {index && <span className="idx">{index}</span>}
          {eyebrow}
        </p>
        <Tag id={id} className={`${titleClass} text-foreground`}>
          {title}
        </Tag>
        {sub && <p className={`lede mt-6 max-w-2xl ${centered ? "mx-auto" : ""}`}>{sub}</p>}
      </div>
      {action && (
        <div className="shrink-0" data-reveal style={{ ["--d" as string]: 2 }}>
          {action}
        </div>
      )}
    </div>
  );
};

export default SectionHeader;
