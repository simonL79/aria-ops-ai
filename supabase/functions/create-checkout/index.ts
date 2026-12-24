
import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import Stripe from "https://esm.sh/stripe@14.21.0";
import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

// Server-side price map — never trust client-supplied prices.
// amount is in pence; interval is the billing cadence for the subscription.
const PLAN_PRICES: Record<string, { name: string; description: string; amount: number; interval: "month" | "year" }> = {
  "basic": {
    name: "A.R.I.A™ Monitor",
    description: "Monthly search and AI description check, evidence log, alert summary and self-serve next steps. No Legal Shield case pack",
    amount: 2900,
    interval: "month",
  },
  "individual": {
    name: "A.R.I.A™ Protect",
    description: "Weekly monitoring, priority alerts, correction plan with owner, due date and next step, and monthly report. Legal Shield evidence preparation, allowance quoted on application",
    amount: 9700,
    interval: "month",
  },
  "pro": {
    name: "A.R.I.A™ Defend",
    description: "Daily monitoring, named case owner, crisis response planning, lawful correction/removal requests, weekly report and private consultation. Legal Shield case preparation and priority solicitor hand-off, allowance quoted on application",
    amount: 39700,
    interval: "month",
  },
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Authenticate the user
    const authHeader = req.headers.get("authorization");
    if (!authHeader) {
      return new Response(JSON.stringify({ error: "Missing authorization header" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL") || "",
      Deno.env.get("SUPABASE_ANON_KEY") || ""
    );

    const token = authHeader.replace("Bearer ", "");
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);

    if (authError || !user) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const stripe = new Stripe(Deno.env.get("STRIPE_SECRET_KEY") || "", { 
      apiVersion: "2023-10-16" 
    });
    
    const { planId } = await req.json();
    
    // Look up price server-side — never use client-supplied price
    const plan = PLAN_PRICES[planId];
    if (!plan) {
      return new Response(JSON.stringify({ error: `Invalid plan: ${planId}. Valid plans: ${Object.keys(PLAN_PRICES).join(", ")}` }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    console.log(`Creating checkout for ${plan.name} at ${plan.amount} pence for user ${user.id}`);

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      customer_email: user.email,
      line_items: [
        {
          price_data: {
            currency: "gbp",
            product_data: {
              name: plan.name,
              description: plan.description,
            },
            unit_amount: plan.amount,
            recurring: { interval: plan.interval },
          },
          quantity: 1,
        },
      ],
      mode: "subscription",
      metadata: { plan_id: planId, user_id: user.id, billing_interval: plan.interval },
      subscription_data: {
        metadata: { plan_id: planId, user_id: user.id },
      },
      success_url: `${req.headers.get("origin")}/thank-you?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${req.headers.get("origin")}/home#pricing`,
    });

    return new Response(JSON.stringify({ url: session.url }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200,
    });
  } catch (error) {
    console.error("Error creating checkout session:", error);
    return new Response(JSON.stringify({ error: "Failed to create checkout session" }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 500,
    });
  }
});
