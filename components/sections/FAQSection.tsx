"use client";

import { motion } from "framer-motion";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui";

const faqs = [
  {
    question: "How do I know these leads are actually qualified and not just random people?",
    answer:
      "Every lead we send you matches three criteria: (1) Search Verification—they literally searched for your service using real keywords, (2) Location Verification—they searched from within your service area, and (3) Intent Verification—their search behavior indicates immediate buying intent. You get the lead + a report of what they searched for and when. That's why 94% of our leads convert to at least a conversation.",
  },
  {
    question: "What if these leads are too targeted and you run out before the month ends?",
    answer:
      "You won't. We're capturing intent data from millions of searches every day across multiple search engines, directories, and platforms. Our Starter customers get 50 leads a month, but we're capturing 10x that for their query-location-service combo. We choose the 50 highest-quality matches for you. If we ever under-deliver (less than 0.3% of the time), you get a credit.",
  },
  {
    question: "How quickly do I start getting leads?",
    answer:
      "Setup takes 48 hours—you fill out your profile, we build your qualification filters, and do a 15-minute call. First leads arrive in 3-5 days. Ongoing, you get leads within 24 hours of a qualified search happening. Most customers see leads arrive within 12 hours. Your sales team could be calling someone within hours of them searching.",
  },
  {
    question: "Can I integrate this with my existing CRM?",
    answer:
      "Absolutely. We integrate directly with Pipedrive, HubSpot, Salesforce, Zoho, Copper, Close, Freshsales, and any CRM with an API. Leads show up automatically, formatted with all contact info, search keywords, and search date. No manual data entry ever.",
  },
  {
    question: "What if your leads don't work for my specific service/location?",
    answer:
      "This is exactly why we have the 30-day guarantee. If we target the wrong people or the leads don't convert, you get your money back. We've tested this across 47 different service categories with consistent 90%+ conversion rates to conversation. Call us before you sign up—we'll honestly tell you if we can deliver for your market.",
  },
  {
    question: "Can I get leads for multiple services or locations?",
    answer:
      "Yes! Starter covers 1 location, Growth covers 3 locations with multiple services (leads segmented as you want), and Scale covers unlimited locations and services. We build custom qualification filters for each service/location combo so leads are targeted to exactly what you do in each place.",
  },
  {
    question: "What's the difference between your leads and other lead gen services?",
    answer:
      "Other services sell you old lists or broad-match leads ($45-200 per lead, 3-8% conversion). They hope someone will be interested. You cold-call people who never asked for anything. We capture real-time intent—only people actively searching for your exact service. Lower volume, but 90%+ conversion to conversation. Think of it this way: they sell you a phone book to cold-call. We sell you people who already asked for you.",
  },
  {
    question: "What if my competitors are using this too?",
    answer:
      "They probably will be—and that's fine for you. If you're on Scale and they're on Growth, you're getting 2x the leads AND getting them first (within hours). Plus, a lead can talk to multiple people. If you close faster and follow up better, you win. Not every competitor uses this, and the ones who do are probably struggling to keep up with volume. You won't be.",
  },
];

export function FAQSection() {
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
            Got Questions?
          </span>
          <h2 className="mb-6 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-[var(--text-secondary)]">
            Everything you need to know about getting qualified leads delivered to your
            CRM.
          </p>
        </motion.div>

        {/* FAQ Accordion */}
        <motion.div
          className="mx-auto max-w-3xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="rounded-2xl bg-white p-8 shadow-sm">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent>
                    <p className="text-[var(--text-secondary)] leading-relaxed">
                      {faq.answer}
                    </p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </motion.div>

        {/* Still Have Questions */}
        <motion.div
          className="mx-auto mt-12 max-w-xl text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-[var(--text-secondary)]">
            Still have questions?{" "}
            <a
              href="#final-cta"
              className="font-semibold text-[var(--primary)] underline-offset-4 hover:underline"
            >
              Book a call with our team
            </a>{" "}
            and we'll answer everything.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
