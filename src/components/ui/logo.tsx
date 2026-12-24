import React from 'react';
import { cn } from '@/lib/utils';
import { BRAND_EXPANSION } from '@/lib/brand';

interface LogoProps {
  variant?: 'default' | 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg' | 'xl' | '3xl' | '10x';
  /** Show the full expansion under the wordmark. Defaults to on for larger sizes. */
  tagline?: boolean;
  className?: string;
}

const wordSize = {
  sm: 'text-lg',
  md: 'text-xl',
  lg: 'text-2xl',
  xl: 'text-3xl',
  '3xl': 'text-6xl',
  '10x': 'text-6xl',
} as const;

/** Text wordmark: the name with its exact expansion. */
const Logo = ({ size = 'md', tagline, className }: LogoProps) => {
  const showTagline = tagline ?? (size !== 'sm' && size !== 'md');
  return (
    <span
      role="img"
      aria-label={`A.R.I.A™ ${BRAND_EXPANSION}`}
      className={cn('inline-flex flex-col items-start leading-none text-foreground', className)}
    >
      <span aria-hidden="true" className={cn('font-display font-medium tracking-[0.16em]', wordSize[size])}>
        A.R.I.A<sup className="ml-0.5 text-[0.4em] tracking-normal text-primary">™</sup>
      </span>
      {showTagline && (
        <span aria-hidden="true" className="mt-1.5 hidden text-[9px] font-medium uppercase tracking-[0.2em] text-muted-foreground sm:block">
          {BRAND_EXPANSION}
        </span>
      )}
    </span>
  );
};

export default Logo;
