
import React, { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Check, Loader2 } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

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

  const plans: Array<{
    id: PlanId;
    name: string;
    price: string;
    period: string;
    description: string;
    features: string[];
    buttonText: string;
    popular: boolean;
  }> = [
    {
      id: "basic",
      name: "Personal Shield",
      price: "£29",
      period: "/month",
      description: "Reputation monitoring + everyday legal protection",
      features: [
        "Personal reputation monitoring",
        "Basic threat detection",
        "Legal Shield: guided intake & AI legal information",
        "Evidence timeline & document organisation",
        "1 solicitor-ready case pack / month",
        "Email support",
      ],
      buttonText: "Get Started",
      popular: false
    },
    {
      id: "individual",
      name: "Creator Shield",
      price: "£97",
      period: "/month",
      description: "For creators & public figures, reputation + defamation prep",
      features: [
        "Advanced reputation & social media monitoring",
        "Search engine tracking",
        "Legal Shield: defamation & harassment evidence prep",
        "Removal request preparation",
        "Unlimited solicitor-ready case packs",
        "OCR evidence extraction & malware scanning",
        "Priority email support",
      ],
      buttonText: "Get Started",
      popular: true
    },
    {
      id: "pro",
      name: "Business Shield",
      price: "£397",
      period: "/month",
      description: "Executive & business protection with full legal support",
      features: [
        "Executive protection suite",
        "Advanced threat intelligence & real-time alerts",
        "Public data-leak monitoring",
        "Legal Shield: contracts, invoices & supplier disputes",
        "Crisis evidence packs & solicitor handover files",
        "Partner solicitor network access",
        "Crisis response team",
        "Priority support",
      ],
      buttonText: "Get Started",
      popular: false
    }
  ];

  const enterprisePlan = {
    name: "Enterprise",
    price: "Quoted on application", period: "",
    description: "Full organization coverage with bespoke legal & reputation cover",
    features: [
      "Full organization coverage",
      "Custom threat models",
      "Multi-entity reputation & legal monitoring",
      "Dedicated account manager",
      "Bespoke solicitor network arrangements",
      "API access & advanced analytics dashboard",
      "Daily reports",
      "Priority support",
    ],
    buttonText: "Contact Sales"
  };

  return (
    <section id="pricing" className="scroll-mt-24 py-28 md:py-36 bg-background">
      <div ref={ref} className={`container mx-auto px-6 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
        <div className="max-w-2xl mx-auto text-center mb-16">
          <span className="text-[11px] font-medium tracking-[0.25em] uppercase text-primary/80">
            Plans
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-semibold mt-4 text-foreground">
            One subscription. Intelligence and legal cover.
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
                  <span className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-bold">
                    Most Popular
                  </span>
                </div>
              )}
              
              <h3 className="font-display text-2xl font-semibold mb-4 text-primary">{plan.name}</h3>
              <div className="mb-6">
                <span className="text-3xl font-bold text-foreground">{plan.price}</span>
                <span className="text-muted-foreground">{plan.period}</span>
              </div>
              <p className="text-card-foreground mb-6">{plan.description}</p>
              
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">
                    <Check className="h-5 w-5 text-primary mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
              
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

        <div className="max-w-3xl mx-auto mt-8">
          <div className="glass-card p-8 transition-colors hover:border-primary/30 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="flex-1">
              <h3 className="font-display text-2xl font-semibold mb-2 text-primary">{enterprisePlan.name}</h3>
              <div className="mb-3">
                <span className="text-2xl font-bold text-foreground">{enterprisePlan.price}</span>
                <span className="text-muted-foreground ml-1">{enterprisePlan.period}</span>
              </div>
              <p className="text-card-foreground mb-4">{enterprisePlan.description}</p>
              <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
                {enterprisePlan.features.map((feature, i) => (
                  <li key={i} className="flex items-start">
                    <Check className="h-5 w-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground py-3 px-8 md:self-center whitespace-nowrap">
              <Link to="/contact">{enterprisePlan.buttonText}</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
