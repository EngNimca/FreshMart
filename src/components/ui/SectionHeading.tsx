import type { ReactNode } from "react";

interface SectionHeadingProps {
  title: string;
  description?: string;
  action?: ReactNode;
}

export default function SectionHeading({
  title,
  description,
  action,
}: SectionHeadingProps) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4 md:mb-8">
      <div className="space-y-2">
        <h2 className="section-title">{title}</h2>

        {description && (
          <p className="section-description">{description}</p>
        )}
      </div>

      {action}
    </div>
  );
}