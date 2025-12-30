"use client";

import { motion } from "framer-motion";
import { Check, Star } from "lucide-react";
import { Button, Badge } from "@/components/ui";

const pricingTiers = [
  {
    name: "Starter",
    price: 497,
    description: "Perfect for single-location businesses just starting out",
    perLead: "$9.94",
    popular: false,
    features: [
      { text: "Up to 50 qualified leads/month", included: true },
      { text: "1 location", included: true },
      { text: "Direct CRM integration", included: true },
      { text: "24-hour lead delivery", included: true },
      { text: "Email support", included: true },
      { text: "30-day money-back guarantee", included: true },
      { text: "Priority support", included: false },
      { text: "Dedicated account manager", included: false },
    ],
    cta: "Start With Starter",
    bestFor: "Lawyers, med spas, dentists, single contractors building their first lead system.",
  },
  {
    name: "Growth",
    price: 997,
    description: "Growing businesses ready to scale",
    perLead: "$6.65",
    popular: true,
    features: [
      { text: "Up to 150 qualified leads/month", included: true },
      { text: "3 locations", included: true },
      { text: "Direct CRM integration", included: true },
      { text: "24-hour lead delivery (priority)", included: true },
      { text: "Phone + email support", included: true },
      { text: "Lead quality guarantee (95%+)", included: true },
      { text: "30-day money-back guarantee", included: true },
      { text: "Dedicated account manager", included: false },
    ],
    cta: "Scale With Growth",
    bestFor: "Multi-location businesses looking to 3x their leads and dominate their market.",
    valueNote: "3x the leads for just $500/month more. Close one extra deal and this tier pays for itself.",
  },
  {
    name: "Scale",
    price: 2497,
    description: "Serious businesses ready to dominate their market",
    perLead: "$5.00-8.00",
    popular: false,
    features: [
      { text: "Unlimited qualified leads (300-500/mo avg)", included: true },
      { text: "Unlimited locations", included: true },
      { text: "Guaranteed 2-hour lead delivery", included: true },
      { text: "Dedicated account manager", included: true },
      { text: "Phone + email + priority support", included: true },
      { text: "Lead quality guarantee (95%+)", included: true },
      { text: "Custom qualification filters", included: true },
      { text: "Quarterly strategy calls", included: true },
    ],
    cta: "Dominate With Scale",
    bestFor: "Enterprise businesses expanding to new markets with unlimited growth potential.",
  },
];

export function PricingSection() {
  return (
    <section id="pricing" className="bg-white py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="mx-auto mb-16 max-w-3xl text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-wider text-[var(--primary)]">
            Simple, Transparent Pricing
          </span>
          <h2 className="mb-6 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
            Choose Your Plan. Get Started Today.{" "}
            <span className="text-[var(--primary)]">Results in Days</span>, Not Months.
          </h2>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid gap-8 lg:grid-cols-3">
          {pricingTiers.map((tier, index) => (
            <motion.div
              key={index}
              className={`relative rounded-2xl border-2 bg-white p-8 transition-all duration-300 ${
                tier.popular
                  ? "border-[var(--primary)] shadow-xl shadow-[var(--primary)]/10"
                  : "border-slate-200 hover:border-[var(--primary)]/50 hover:shadow-lg"
              }`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <Badge variant="gold" size="lg">
                    <Star className="h-4 w-4 fill-current" />
                    Most Popular (70% Choose This)
                  </Badge>
                </div>
              )}

              {/* Header */}
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-[var(--text-primary)]">{tier.name}</h3>
                <p className="mt-2 text-[var(--text-secondary)]">{tier.description}</p>
              </div>

              {/* Price */}
              <div className="mb-6">
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-bold text-[var(--text-primary)]">
                    ${tier.price.toLocaleString()}
                  </span>
                  <span className="text-[var(--text-secondary)]">/mo</span>
                </div>
                <p className="mt-2 text-sm text-[var(--primary)]">
                  Per Lead Cost: {tier.perLead}
                </p>
              </div>

              {/* Features */}
              <ul className="mb-8 space-y-4">
                {tier.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check
                      className={`mt-0.5 h-5 w-5 flex-shrink-0 ${
                        feature.included ? "text-[var(--primary)]" : "text-slate-300"
                      }`}
                    />
                    <span
                      className={
                        feature.included
                          ? "text-[var(--text-primary)]"
                          : "text-slate-400 line-through"
                      }
                    >
                      {feature.text}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Value Note */}
              {tier.valueNote && (
                <div className="mb-6 rounded-lg bg-[var(--primary)]/5 p-4">
                  <p className="text-sm font-medium text-[var(--primary)]">{tier.valueNote}</p>
                </div>
              )}

              {/* Best For */}
              <p className="mb-6 text-sm text-[var(--text-secondary)]">
                <strong>Best For:</strong> {tier.bestFor}
              </p>

              {/* CTA */}
              <Button
                variant={tier.popular ? "primary" : "outline"}
                size="lg"
                fullWidth
                className="mt-auto"
              >
                {tier.cta}
              </Button>
            </motion.div>
          ))}
        </div>

        {/* Bottom Notes */}
        <motion.div
          className="mx-auto mt-16 max-w-2xl text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="grid gap-4 text-sm text-[var(--text-secondary)] sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex items-center justify-center gap-2">
              <Check className="h-4 w-4 text-[var(--primary)]" />
              No Setup Fee
            </div>
            <div className="flex items-center justify-center gap-2">
              <Check className="h-4 w-4 text-[var(--primary)]" />
              No Long-Term Contract
            </div>
            <div className="flex items-center justify-center gap-2">
              <Check className="h-4 w-4 text-[var(--primary)]" />
              No Hidden Fees
            </div>
            <div className="flex items-center justify-center gap-2">
              <Check className="h-4 w-4 text-[var(--primary)]" />
              Leads Guaranteed
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
