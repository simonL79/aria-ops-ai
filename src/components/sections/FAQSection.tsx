
import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { ENQUIRY_EMAIL, PRICE_LADDER, PLAN_LIMITATIONS, BILLING_TERMS, LEGAL_SHIELD_STATEMENT, LEGAL_SHIELD_LIMITS, LEGAL_SHIELD_FAIR_USE } from '@/lib/brand';

export const faqs = [
  {
    question: "What is A.R.I.A™?",
    answer: "A.R.I.A™ stands for Artificial Reputation Intelligence Agent. Founded by Simon Lindsay, it helps individuals and organisations monitor, understand and protect their online reputation, and helps them organise evidence for a solicitor through ARIA Legal Shield™."
  },
  {
    question: "Who is behind A.R.I.A™?",
    answer: "A.R.I.A™ was founded by Simon Lindsay. You can read more about him at simon-lindsay.com and nnsm.co.uk, or on the founder page of this site."
  },
  {
    question: "How do I contact A.R.I.A™?",
    answer: `Email ${ENQUIRY_EMAIL}. The enquiry forms on this site prepare an email to that address in your own email app, so you can see exactly what you send.`
  },
  {
    question: "What does A.R.I.A™ look for?",
    answer: "A.R.I.A™ looks for emerging reputation risks in public sources, such as hostile narratives, negative press, impersonation and cloned profiles, synthetic content, suspicious reviews and changes in search results."
  },
  {
    question: "Can you guarantee that content will be removed?",
    answer: "No. Nobody can honestly guarantee removal or suppression of online content. Outcomes depend on the platform, the content and the law. We will always tell you which lawful routes are realistic for your situation."
  },
  {
    question: "What methods do you use?",
    answer: "Lawful methods only. We work with public sources, platform reporting policies and recognised legal routes. We do not hack accounts, access private messages or impersonate anyone."
  },
  {
    question: "Is ARIA Legal Shield™ legal advice?",
    answer: `No. ${LEGAL_SHIELD_STATEMENT}`
  },
  {
    question: "Which plans include ARIA Legal Shield™?",
    answer: `${LEGAL_SHIELD_LIMITS.slice(0, 3).join(" ")} There is no separate Legal Shield fee. ${LEGAL_SHIELD_FAIR_USE}`
  },
  {
    question: "How are alerts handled?",
    answer: "Alerts are sorted by severity. Lower-risk items are logged for review, and more serious items are raised with you and reviewed by a person, with suggested next steps."
  },
  {
    question: "How quickly do you respond?",
    answer: "Monitor checks monthly, Protect monitors weekly and Defend monitors daily. These are monitoring frequencies, not guaranteed response times. We do not promise round-the-clock support or a fixed response time."
  },
  {
    question: "Is my data confidential?",
    answer: "Yes. We handle personal data in line with UK GDPR and offer an NDA on request. Your details are used only to deliver the service you have asked for."
  },
  {
    question: "How does pricing work?",
    answer: PRICE_LADDER.map((plan) => `${plan.name} at £${plan.monthlyGbp} per month: ${plan.features.join(", ")}. ${plan.legalShield}.`).join(" ") + " These are the only published prices. Private audits, campaigns and enterprise programmes are quoted on application."
  },
  { question: "Do plans renew automatically, and how do VAT and cancellation work?", answer: BILLING_TERMS },
  { question: "What are the limits of the service?", answer: PLAN_LIMITATIONS }
];

export const homeFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

const FAQSection = () => {
  const { ref, visible } = useScrollReveal(0.1);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-28 md:py-36 bg-background">
      <div ref={ref} className={`container mx-auto px-6 max-w-3xl transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
        <div className="text-center mb-16">
          <span className="text-[11px] font-medium tracking-[0.25em] uppercase text-primary/80">
            Questions
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-semibold mt-4 text-foreground">
            Frequently asked questions
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="glass-card overflow-hidden hover:border-primary/30 transition-colors"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between px-6 py-5 text-left text-foreground font-medium text-lg"
              >
                {faq.question}
                <ChevronDown
                  className={`h-5 w-5 text-primary transition-transform duration-300 flex-shrink-0 ml-4 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <p className="px-6 pb-5 text-muted-foreground leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
