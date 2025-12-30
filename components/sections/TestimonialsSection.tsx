"use client";

import { motion } from "framer-motion";
import { TestimonialCard } from "@/components/ui";

const testimonials = [
  {
    quote:
      "I was spending $8,000 a month on Google Ads and getting about 40 clicks and maybe 8 qualified leads per month. Half of those were people who weren't actually injured or wanted free legal advice. We were closing maybe 3 cases a month. Day one with Leads In Your Lap, we got 4 leads. Day three, we closed one. By month two, we'd closed 14 cases. We cut our ad spend in half and are making 4x the money.",
    name: "Marcus Chen",
    title: "Personal Injury Attorney",
    company: "Chicago",
    result: "467% increase in closed cases • $340,000+ new revenue in 60 days",
  },
  {
    quote:
      "When we opened our med spa, I tried Facebook ads, Google My Business, Yelp ads... nothing worked. I was spending $2,500 a month with almost no results. With Leads In Your Lap, we started getting leads from people actually searching 'Botox in Austin.' The average booking rate on these leads is 73%. By month three, we were getting 47 qualified leads a month. Average spend per client acquisition went from $208 to $71.",
    name: "Jennifer Martinez",
    title: "Owner",
    company: "Glow Med Spa, Austin",
    result: "47 qualified leads/month • 73% booking rate • $137 saved per acquisition",
  },
  {
    quote:
      "Luxury car sales are brutal. Our cost per lead was $180-220, and most weren't serious buyers. When we started using Leads In Your Lap, these leads are coming from people actively searching 'BMW dealer in LA.' In the first month, we got 82 qualified leads and closed 18. Our cost per acquisition dropped to $51. By month two, we were at 23 sales. We hired two more sales reps just to handle the volume.",
    name: "Robert Takahashi",
    title: "Sales Director",
    company: "BMW Dealership, Los Angeles",
    result: "23 BMW sales/month (283% increase) • $51 cost per acquisition (76% reduction)",
  },
];

const logos = [
  { name: "Law Firm", category: "Legal" },
  { name: "Med Spa", category: "Healthcare" },
  { name: "Auto Dealer", category: "Automotive" },
  { name: "Dental", category: "Healthcare" },
  { name: "HVAC", category: "Home Services" },
  { name: "Real Estate", category: "Property" },
];

export function TestimonialsSection() {
  return (
    <section className="bg-[var(--background-muted)] py-20 lg:py-32">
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
            Real Results From Real Businesses
          </span>
          <h2 className="mb-6 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
            Join 1,247+ Local Businesses Already{" "}
            <span className="text-[var(--primary)]">Crushing It</span>
          </h2>
        </motion.div>

        {/* Testimonial Cards */}
        <div className="mb-16 grid gap-8 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <TestimonialCard
                quote={testimonial.quote}
                name={testimonial.name}
                title={testimonial.title}
                company={testimonial.company}
                result={testimonial.result}
                rating={5}
              />
            </motion.div>
          ))}
        </div>

        {/* Industry Logos */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="mb-8 text-sm font-medium uppercase tracking-wider text-[var(--text-secondary)]">
            Trusted by businesses in 47+ industries
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8">
            {logos.map((logo, index) => (
              <motion.div
                key={index}
                className="rounded-lg bg-white px-6 py-4 shadow-sm"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <div className="text-center">
                  <p className="font-semibold text-[var(--text-primary)]">{logo.name}</p>
                  <p className="text-sm text-[var(--text-secondary)]">{logo.category}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
