
import React, { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Loader2 } from 'lucide-react';
import Reveal, { Eyebrow } from '@/components/home/Reveal';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { PRICE_LADDER, PLAN_COMPARISON, PLAN_LIMITATIONS, BILLING_TERMS, ENQUIRY_EMAIL, ENQUIRY_MAILTO } from '@/lib/brand';

type PlanId = 'basic' | 'individual' | 'pro';

const PricingSection = () => {
  const navigate = useNavigate();
  const [loadingPlan, setLoadingPlan] = useState<PlanId | null>(null);

  const handleCheckout = useCallback(async (planId: PlanId) => {
    setLoadingPlan(planId);
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        toast.info('Please sign in to subscribe');
        navigate(`/auth?redirect=/home%23pricing&plan=${planId}`);
        return;
      }
      const { data, error } = await supabase.functions.invoke('create-checkout', {
        body: { planId },
      });
      if (error) throw error;
      if (data?.url) {
        window.location.href = data.url;
      } else {
        throw new Error('No checkout URL returned');
      }
    } catch (err) {
      console.error('Checkout error:', err);
      toast.error('Unable to start checkout', {
        description: 'Please try again later or contact support.',
      });
    } finally {
      setLoadingPlan(null);
    }
  }, [navigate]);

  // Resume checkout automatically after the user signs in / creates an account
  useEffect(() => {
    let plan: string | null = null;
    try {
      plan = sessionStorage.getItem('resumeCheckoutPlan');
    } catch {
      plan = null;
    }
    if (plan && ['basic', 'individual', 'pro'].includes(plan)) {
      try {
        sessionStorage.removeItem('resumeCheckoutPlan');
      } catch {
        /* ignore */
      }
      handleCheckout(plan as PlanId);
    }
  }, [handleCheckout]);

  const plans = PRICE_LADDER.map((plan) => ({
    ...plan,
    price: `£${plan.monthlyGbp}`,
    period: '/month',
    buttonText: `Choose ${plan.name}`,
  }));

  return (
    <section id="pricing" className="scroll-mt-24 border-b border-border">
      <Reveal className="container mx-auto px-6 py-20 md:py-28">
        <div className="max-w-2xl">
          <Eyebrow>Plans</Eyebrow>
          <h2 className="mt-5 font-display text-4xl font-normal leading-tight text-foreground md:text-5xl">
            Monitor. Protect. Defend.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Three monthly plans, each with a defined scope. Prices include VAT.
          </p>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden rounded-md border border-border bg-border md:grid-cols-3">
          {plans.map((plan) => (
            <div key={plan.id} className="flex flex-col bg-background p-7 md:p-8" data-testid={`plan-${plan.id}`}>
              <h3 className="font-display text-3xl font-normal text-foreground">{plan.name}</h3>
              <p className="mt-4 flex items-baseline gap-1.5">
                <span className="font-display text-5xl text-foreground">{plan.price}</span>
                <span className="text-sm text-muted-foreground">per month, VAT included</span>
              </p>
              <p className="mt-4 min-h-[3rem] leading-relaxed text-muted-foreground">{plan.description}</p>

              <ul className="mt-6 flex-1 divide-y divide-border border-y border-border text-[15px]">
                {plan.features.map((feature) => (
                  <li key={feature} className="py-3 text-foreground">{feature}</li>
                ))}
              </ul>
              <p className="mt-5 text-sm leading-relaxed text-muted-foreground" data-testid={`legal-shield-${plan.id}`}>
                {plan.legalShield}
              </p>

              <Button
                onClick={() => handleCheckout(plan.id)}
                disabled={loadingPlan !== null}
                variant={plan.id === 'individual' ? 'default' : 'outline'}
                className={`mt-7 h-12 w-full rounded-sm text-sm font-medium tracking-wide ${
                  plan.id === 'individual' ? '' : 'border-primary/60 bg-transparent text-foreground hover:bg-primary/10 hover:text-foreground'
                }`}
              >
                {loadingPlan === plan.id ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Processing...
                  </>
                ) : (
                  plan.buttonText
                )}
              </Button>
            </div>
          ))}
        </div>

        <div className="mt-16">
          <h3 className="font-display text-3xl font-normal text-foreground">Compare the three plans</h3>

          {/* Phone: one block per row, no sideways scrolling */}
          <dl className="mt-6 divide-y divide-border border-y border-border md:hidden" data-testid="plan-comparison-mobile">
            {PLAN_COMPARISON.map((row) => (
              <div key={row.label} className="py-5">
                <dt className="text-[11px] font-medium uppercase tracking-[0.2em] text-primary">{row.label}</dt>
                <dd className="mt-3 space-y-2.5 text-sm">
                  {row.values.map((value, i) => (
                    <p key={i} className="grid grid-cols-[5rem_1fr] gap-3">
                      <span className="font-medium text-foreground">{plans[i].name}</span>
                      <span className="text-muted-foreground">{value}</span>
                    </p>
                  ))}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 hidden overflow-x-auto rounded-md border border-border md:block" tabIndex={0} role="region" aria-label="Plan comparison">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">Monthly A.R.I.A plan comparison</caption>
              <thead className="bg-card text-foreground">
                <tr><th scope="col" className="p-5 text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">Included support</th>{plans.map((plan) => <th scope="col" key={plan.id} className="p-5 font-display text-xl font-normal">{plan.name}<span className="mt-1 block font-sans text-sm text-muted-foreground">{plan.price} per month</span></th>)}</tr>
              </thead>
              <tbody>{PLAN_COMPARISON.map((row) => <tr key={row.label} className="border-t border-border"><th scope="row" className="p-5 align-top font-medium text-foreground">{row.label}</th>{row.values.map((value, i) => <td key={i} className="p-5 align-top text-muted-foreground">{value}</td>)}</tr>)}</tbody>
            </table>
          </div>

          <div className="mt-10 grid gap-10 md:grid-cols-2">
            <div className="border-t border-border pt-6">
              <h3 className="font-display text-2xl font-normal text-foreground">Billing, renewal and cancellation</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{BILLING_TERMS} <Link to="/terms" className="text-primary underline underline-offset-4">Read current terms</Link>.</p>
            </div>
            <div className="border-t border-border pt-6">
              <h3 className="font-display text-2xl font-normal text-foreground">What the plans do not promise</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{PLAN_LIMITATIONS}</p>
            </div>
          </div>
          <p className="mt-8 text-sm text-muted-foreground">Legal Shield is part of the plans and has no separate fee. <Link to="/services/legal-shield#plans" className="text-primary underline underline-offset-4">See Legal Shield limits, fair use and exclusions</Link>.</p>
          <p className="mt-3 text-sm text-muted-foreground">Private audits, campaigns and enterprise programmes are quoted on application. <Link to="/contact" className="text-primary underline underline-offset-4">Discuss a private engagement</Link> or email{' '}
            <a href={ENQUIRY_MAILTO} className="text-primary underline underline-offset-4">{ENQUIRY_EMAIL}</a>.</p>
        </div>
      </Reveal>
    </section>
  );
};

export default PricingSection;
