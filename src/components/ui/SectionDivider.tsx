import React from 'react';

interface SectionDividerProps {
  /** Kept for existing callers; the divider is always a plain hairline. */
  glow?: boolean;
}

/** Quiet hairline rule between sections. */
const SectionDivider = (_props: SectionDividerProps) => (
  <div className="py-6" role="presentation">
    <div className="h-px w-full bg-border" />
  </div>
);

export default SectionDivider;
