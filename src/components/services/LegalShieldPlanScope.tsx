import { Link } from 'react-router-dom';
import { Check, X } from 'lucide-react';
import {
  PRICE_LADDER,
  LEGAL_SHIELD_STATEMENT,
  LEGAL_SHIELD_LIMITS,
  LEGAL_SHIELD_FAIR_USE,
  LEGAL_SHIELD_EXCLUSIONS,
} from '@/lib/brand';

/** How ARIA Legal Shield differs across Monitor, Protect and Defend, with limits, fair use and exclusions. */
const LegalShieldPlanScope = ({ showLink = false }: { showLink?: boolean }) => (
  <div className="glass-card border-primary/40 p-8 md:p-12" data-testid="legal-shield-plan-scope">
    <p className="text-[11px] font-medium tracking-[0.25em] uppercase text-primary/80 mb-3">Legal Shield in your plan</p>
    <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4 text-foreground">What each plan includes</h2>
    <p className="text-muted-foreground leading-relaxed mb-8 max-w-3xl">
      ARIA Legal Shield™ has no separate fee. It is part of the A.R.I.A™ plans, and what you get depends on the plan you choose.
    </p>

    <div className="overflow-x-auto rounded-xl border border-border mb-8" tabIndex={0} role="region" aria-label="Legal Shield by plan">
      <table className="w-full min-w-[560px] text-sm text-left">
        <caption className="sr-only">ARIA Legal Shield by plan</caption>
        <thead className="bg-secondary text-foreground">
          <tr>
            <th scope="col" className="p-4">Plan</th>
            <th scope="col" className="p-4">Price</th>
            <th scope="col" className="p-4">Legal Shield</th>
          </tr>
        </thead>
        <tbody>
          {PRICE_LADDER.map((plan) => (
            <tr key={plan.id} className="border-t border-border">
              <th scope="row" className="p-4 font-medium text-foreground">{plan.name}</th>
              <td className="p-4 text-muted-foreground whitespace-nowrap">£{plan.monthlyGbp} per month</td>
              <td className="p-4 text-muted-foreground">{plan.legalShield}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    <div className="grid md:grid-cols-2 gap-8">
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-3">Limits</h3>
        <ul className="space-y-2">
          {LEGAL_SHIELD_LIMITS.map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
              <Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">Fair use</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">{LEGAL_SHIELD_FAIR_USE}</p>
      </div>
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-3">Not included</h3>
        <ul className="space-y-2">
          {LEGAL_SHIELD_EXCLUSIONS.map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
              <X className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>

    <p className="mt-8 text-sm text-muted-foreground leading-relaxed border-t border-border pt-6">{LEGAL_SHIELD_STATEMENT}</p>
    {showLink && (
      <p className="mt-4 text-sm">
        <Link to="/services/legal-shield" className="text-primary underline">Read more about ARIA Legal Shield™</Link>
      </p>
    )}
  </div>
);

export default LegalShieldPlanScope;
