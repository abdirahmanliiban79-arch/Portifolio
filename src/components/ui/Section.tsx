import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Standard page width and side padding. */
export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("mx-auto w-full max-w-[84rem] px-5 sm:px-8 lg:px-12", className)}>
      {children}
    </div>
  );
}

type HeadingProps = {
  id: string;
  title: ReactNode;
  lead?: ReactNode;
  className?: string;
};

export function Heading({ id, title, lead, className }: HeadingProps) {
  return (
    <div className={className}>
      <h2 id={id} className="display max-w-[18ch] text-[clamp(2.6rem,5.4vw,4.75rem)] leading-[1.02]">
        {title}
      </h2>
      {lead ? (
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-secondary">{lead}</p>
      ) : null}
    </div>
  );
}
