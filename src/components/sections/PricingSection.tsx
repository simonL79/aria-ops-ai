
import React, { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Check, Loader2 } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { PRICE_LADDER, PLAN_COMPARISON, PLAN_LIMITATIONS, BILLING_TERMS } from '@/lib/brand';

type PlanId = 'basic' | 'individual' | 'pro';

const PricingSection = () => {
  const { ref, visible } = useScrollReveal(0.1);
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
    popular: plan.id === 'individual',
  }));

  return (
    <section id="pricing" className="scroll-mt-24 py-28 md:py-36 bg-background">
      <div ref={ref} className={`container mx-auto px-6 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
        <div className="max-w-2xl mx-auto text-center mb-16">
          <span className="text-[11px] font-medium tracking-[0.25em] uppercase text-primary/80">
            Plans
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-semibold mt-4 text-foreground">
            Monitor. Protect. Defend.
          </h2>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <div 
              key={index} 
              className={`glass-card p-8 transition-colors hover:border-primary/30 ${
                plan.popular ? 'border-2 !border-primary' : ''
              } relative`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-bold whitespace-nowrap">
                    Weekly monitoring
                  </span>
                </div>
              )}
              
              <h3 className="font-display text-2xl font-semibold mb-4 text-primary">{plan.name}</h3>
              <div className="mb-6">
                <span className="text-3xl font-bold text-foreground">{plan.price}</span>
                <span className="text-muted-foreground">{plan.period}</span>
              </div>
              <p className="text-card-foreground mb-6">{plan.description}</p>
              
              <ul className="space-y-3 mb-6">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">
                    <Check className="h-5 w-5 text-primary mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
              <p className="text-sm text-muted-foreground border-t border-border pt-4 mb-8" data-testid={`legal-shield-${plan.id}`}>
                {plan.legalShield}
              </p>
              
              <Button
                onClick={() => handleCheckout(plan.id)}
                disabled={loadingPlan !== null}
                className={`w-full py-3 ${
                  plan.popular
                    ? 'bg-primary hover:bg-primary/90 text-primary-foreground'
                    : 'bg-secondary hover:bg-secondary/80 text-secondary-foreground border border-border'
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

        <div className="max-w-5xl mx-auto mt-12">
          <h3 className="font-display text-2xl font-semibold mb-6 text-foreground">Compare the three plans</h3>
          <div className="overflow-x-auto rounded-xl border border-border" tabIndex={0} role="region" aria-label="Plan comparison">
            <table className="w-full min-w-[680px] text-sm text-left">
              <caption className="sr-only">Monthly A.R.I.A plan comparison</caption>
              <thead className="bg-secondary text-foreground">
                <tr><th scope="col" className="p-4">Included support</th>{plans.map((plan) => <th scope="col" key={plan.id} className="p-4">{plan.name}<span className="block font-normal text-muted-foreground">{plan.price} per month</span></th>)}</tr>
              </thead>
              <tbody>{PLAN_COMPARISON.map((row) => <tr key={row.label} className="border-t border-border"><th scope="row" className="p-4 font-medium text-foreground">{row.label}</th>{row.values.map((value, i) => <td key={i} className="p-4 text-muted-foreground align-top">{value}</td>)}</tr>)}</tbody>
            </table>
          </div>
          <p className="mt-6 text-sm text-muted-foreground leading-relaxed">{PLAN_LIMITATIONS}</p>
          <div className="mt-6 glass-card p-6">
            <h3 className="text-lg font-semibold text-foreground mb-2">Billing, renewal and cancellation</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{BILLING_TERMS} <Link to="/terms" className="text-primary underline">Read current terms</Link>.</p>
          </div>
          <p className="mt-6 text-sm text-muted-foreground">Legal Shield is part of the plans and has no separate fee. <Link to="/services/legal-shield#plans" className="text-primary underline">See Legal Shield limits, fair use and exclusions</Link>.</p>
          <p className="mt-3 text-sm text-muted-foreground">Private audits, campaigns and enterprise programmes are quoted on application. <Link to="/contact" className="text-primary underline">Discuss a private engagement</Link> or email{' '}
            <a href="mailto:simon@ariaops.co.uk" className="text-primary underline">simon@ariaops.co.uk</a>.</p>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
