import React from 'react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { cn } from '@/lib/utils';

/** Gentle fade-up on first view. Skipped for visitors who prefer reduced motion. */
const Reveal = ({ children, className }: { children: React.ReactNode; className?: string }) => {
  const { ref, visible } = useScrollReveal(0.08);
  return (
    <div
      ref={ref}
      className={cn(
        'transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0',
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3',
        className,
      )}
    >
      {children}
    </div>
  );
};

export const Eyebrow = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <p className={cn('text-[11px] font-medium uppercase tracking-[0.24em] text-primary', className)}>{children}</p>
);

export default Reveal;
