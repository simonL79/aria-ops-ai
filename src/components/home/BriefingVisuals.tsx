import React from 'react';
import { cn } from '@/lib/utils';

/**
 * Illustrative interface panels for the homepage. They show the shape of what a
 * client receives. They never contain names, dates, figures or any client data.
 */
const Frame = ({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) => (
  <figure className={cn('rounded-md border border-border bg-card', className)} data-testid="illustrative-panel">
    <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-3">
      <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">{title}</span>
      <span className="shrink-0 rounded-full border border-primary/50 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.16em] text-primary">
        Illustrative
      </span>
    </div>
    <div className="p-5">{children}</div>
    <figcaption className="border-t border-border px-5 py-3 text-xs text-muted-foreground">
      Illustration of the layout only. No client data is shown.
    </figcaption>
  </figure>
);

const Line = ({ w }: { w: string }) => (
  <span aria-hidden="true" className="block h-2 rounded-full bg-foreground/15" style={{ width: w }} />
);

const Tag = ({ children, tone = 'quiet' }: { children: React.ReactNode; tone?: 'quiet' | 'gold' | 'blue' }) => (
  <span
    className={cn(
      'inline-flex shrink-0 items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium',
      tone === 'gold' && 'border-primary/50 text-primary',
      tone === 'blue' && 'border-info/50 text-info',
      tone === 'quiet' && 'border-border text-muted-foreground',
    )}
  >
    {children}
  </span>
);

export const BriefingCard = ({ className }: { className?: string }) => (
  <Frame title="Reputation briefing" className={className}>
    <dl className="divide-y divide-border text-sm">
      {[
        ['Subject', 'Your name or organisation'],
        ['Search results', 'Reviewed'],
        ['AI descriptions', 'Reviewed'],
        ['New items', 'Logged with evidence'],
        ['Next step', 'Set out clearly'],
      ].map(([k, v]) => (
        <div key={k} className="flex items-baseline justify-between gap-6 py-3 first:pt-0 last:pb-0">
          <dt className="text-muted-foreground">{k}</dt>
          <dd className="text-right text-foreground">{v}</dd>
        </div>
      ))}
    </dl>
  </Frame>
);

export const AiAnswerPanel = ({ className }: { className?: string }) => (
  <Frame title="AI answer check" className={className}>
    <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Question asked</p>
    <p className="mt-2 font-display text-xl text-foreground">“Who is [your name]?”</p>
    <p className="mt-6 text-xs uppercase tracking-[0.18em] text-muted-foreground">Answer, line by line</p>
    <ul className="mt-3 space-y-4">
      {[
        { w: '92%', w2: '64%', tag: 'Accurate', tone: 'blue' as const },
        { w: '85%', w2: '48%', tag: 'Out of date', tone: 'gold' as const },
        { w: '78%', w2: '56%', tag: 'Unsupported', tone: 'quiet' as const },
      ].map((row) => (
        <li key={row.tag} className="flex items-start justify-between gap-4">
          <span className="flex-1 space-y-2 pt-1.5">
            <Line w={row.w} />
            <Line w={row.w2} />
          </span>
          <Tag tone={row.tone}>{row.tag}</Tag>
        </li>
      ))}
    </ul>
    <p className="mt-6 text-sm text-muted-foreground">Each answer is recorded in your evidence log.</p>
  </Frame>
);

export const EvidenceTimeline = ({ className }: { className?: string }) => (
  <Frame title="Evidence log" className={className}>
    <ol className="relative space-y-6 border-l border-border pl-6">
      {['Item found in a public source', 'Capture saved with its source', 'Added to your chronology'].map((label) => (
        <li key={label} className="relative">
          <span aria-hidden="true" className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border border-primary bg-background" />
          <p className="text-sm text-foreground">{label}</p>
          <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
            <span>Date</span>
            <Line w="72px" />
            <span>Source</span>
            <Line w="96px" />
          </div>
        </li>
      ))}
    </ol>
  </Frame>
);

export const AlertCard = ({ className }: { className?: string }) => (
  <Frame title="Alert" className={className}>
    <div className="flex items-center justify-between gap-4">
      <p className="text-sm text-muted-foreground">What was found</p>
      <Tag tone="gold">Priority</Tag>
    </div>
    <div className="mt-3 space-y-2">
      <Line w="94%" />
      <Line w="70%" />
    </div>
    <dl className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-md border border-border bg-border text-sm sm:grid-cols-3">
      {[
        ['Owner', 'A named person'],
        ['Due date', 'An agreed date'],
        ['Next step', 'One clear action'],
      ].map(([k, v]) => (
        <div key={k} className="bg-card p-4">
          <dt className="text-[11px] font-medium uppercase tracking-[0.18em] text-primary">{k}</dt>
          <dd className="mt-1.5 text-foreground">{v}</dd>
        </div>
      ))}
    </dl>
  </Frame>
);
