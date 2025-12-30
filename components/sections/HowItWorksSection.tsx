"use client";

import { motion } from "framer-motion";
import { ClipboardList, Radar, Inbox, ArrowRight } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: ClipboardList,
    title: "Tell Us What You Want",
    time: "15 Minutes",
    description:
      "Fill out a simple form: What service do you provide? What locations do you serve? What does your ideal customer look like?",
    result: "A personalized lead qualification profile built specifically for your business.",
  },
  {
    number: "02",
    icon: Radar,
    title: "We Capture Real-Time Intent Data",
    time: "Happens Automatically",
    description:
      "Our system monitors real-time search behavior across the internet. When someone searches for your service in your area, we identify them, verify they're qualified, and pull their contact information.",
    result: "A stream of leads who were actively searching for exactly what you sell—right now, not last month.",
    qualifications: [
      "They searched for your exact service",
      "They're in your service area",
      "Their search behavior indicates immediate buying intent",
      "They match your ideal customer profile",
    ],
  },
  {
    number: "03",
    icon: Inbox,
    title: "Leads Hit Your CRM",
    time: "Ready to Close",
    description:
      "The lead appears in your CRM instantly. No manual entry. No forms. No waiting. Each lead includes: name, phone, email, location, what they searched for, and when.",
    result: "A qualified lead in front of you within minutes of them searching, before they've called competitors.",
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="bg-white py-20 lg:py-32">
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
            Three Steps to Real Buyers
          </span>
          <h2 className="mb-6 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
            The System That Gets Qualified Leads Into Your CRM
          </h2>
          <p className="text-lg text-[var(--text-secondary)]">
            No fluff, no waiting. Just real buyers delivered automatically.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting Line */}
          <div className="absolute left-1/2 top-0 hidden h-full w-0.5 -translate-x-1/2 bg-gradient-to-b from-[var(--primary)] via-[var(--secondary)] to-[var(--primary)] lg:block" />

          <div className="space-y-12 lg:space-y-24">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                className={`relative grid items-center gap-8 lg:grid-cols-2 lg:gap-16 ${
                  index % 2 === 1 ? "lg:direction-rtl" : ""
                }`}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                {/* Step Number Indicator */}
                <div className="absolute left-1/2 top-0 z-10 hidden -translate-x-1/2 lg:block">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--primary)] text-2xl font-bold text-white shadow-lg">
                    {step.number}
                  </div>
                </div>

                {/* Content */}
                <div
                  className={`rounded-2xl bg-[var(--background-muted)] p-8 lg:p-12 ${
                    index % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <div className="mb-4 flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--primary)]/10 lg:hidden">
                      <span className="text-xl font-bold text-[var(--primary)]">
                        {step.number}
                      </span>
                    </div>
                    <span className="rounded-full bg-[var(--primary)]/10 px-4 py-1 text-sm font-medium text-[var(--primary)]">
                      {step.time}
                    </span>
                  </div>

                  <h3 className="mb-4 text-2xl font-bold text-[var(--text-primary)]">
                    {step.title}
                  </h3>

                  <p className="mb-6 text-lg text-[var(--text-secondary)]">
                    {step.description}
                  </p>

                  {step.qualifications && (
                    <div className="mb-6 space-y-2">
                      <p className="font-semibold text-[var(--text-primary)]">
                        How We Know They're Qualified:
                      </p>
                      <ul className="space-y-2">
                        {step.qualifications.map((qual, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-[var(--text-secondary)]"
                          >
                            <ArrowRight className="mt-1 h-4 w-4 flex-shrink-0 text-[var(--primary)]" />
                            {qual}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="rounded-lg bg-[var(--primary)]/5 p-4">
                    <p className="font-medium text-[var(--primary)]">
                      ✅ What You Get: {step.result}
                    </p>
                  </div>
                </div>

                {/* Icon Side */}
                <div
                  className={`hidden items-center justify-center lg:flex ${
                    index % 2 === 1 ? "lg:order-1" : ""
                  }`}
                >
                  <motion.div
                    className="flex h-40 w-40 items-center justify-center rounded-full bg-[var(--primary)]/10"
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <step.icon className="h-20 w-20 text-[var(--primary)]" />
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
