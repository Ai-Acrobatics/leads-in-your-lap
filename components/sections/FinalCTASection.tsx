"use client";

import { motion } from "framer-motion";
import { ArrowRight, Calendar, FileText, Clock } from "lucide-react";
import { Button, CalEmbed } from "@/components/ui";

export function FinalCTASection() {
  return (
    <section id="final-cta" className="bg-white py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left: Copy */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-wider text-[var(--primary)]">
              Take Action Now
            </span>
            <h2 className="mb-6 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
              The Only Question Left Is:{" "}
              <span className="text-[var(--primary)]">
                Who's Going to Own Your Market First?
              </span>
            </h2>

            <div className="mb-8 space-y-6 text-lg text-[var(--text-secondary)]">
              <p>You've got three options:</p>

              <div className="rounded-lg bg-red-50 p-4">
                <p className="font-semibold text-red-600">Option 1: Keep Doing What You're Doing</p>
                <p className="mt-2 text-sm text-red-500">
                  Keep spending $3,000-5,000/month on random ads. Keep calling tire-kickers.
                  Keep losing deals to competitors. Cost: $36,000-60,000/year in wasted spend.
                </p>
              </div>

              <div className="rounded-lg bg-amber-50 p-4">
                <p className="font-semibold text-amber-600">Option 2: Try Something Else</p>
                <p className="mt-2 text-sm text-amber-500">
                  Switch to a different lead gen company. Repeat the same cycle. Same results,
                  different company name.
                </p>
              </div>

              <div className="rounded-lg bg-[var(--primary)]/10 p-4">
                <p className="font-semibold text-[var(--primary)]">Option 3: Actually Solve This</p>
                <p className="mt-2 text-sm text-[var(--text-secondary)]">
                  Stop guessing. Start capturing. Get in front of people who are actively
                  searching for what you sell, right now, in your area.
                </p>
              </div>
            </div>

            {/* The Math */}
            <div className="mb-8 rounded-xl bg-[var(--background-muted)] p-6">
              <p className="mb-2 font-semibold text-[var(--text-primary)]">The Math Is Simple:</p>
              <ul className="space-y-1 text-[var(--text-secondary)]">
                <li>• Growth plan = $997/month</li>
                <li>• Average deal value = $2,500</li>
                <li>• Close 1 extra deal = 2+ months paid for</li>
              </ul>
              <p className="mt-4 font-semibold text-[var(--primary)]">
                Most customers close 4-8 extra deals a month on these leads.
              </p>
            </div>

            {/* Scarcity */}
            <div className="mb-8 flex items-start gap-4 rounded-lg border-2 border-[var(--accent-gold)] bg-[var(--accent-gold)]/10 p-4">
              <Clock className="h-6 w-6 flex-shrink-0 text-[var(--accent-gold)]" />
              <div>
                <p className="font-semibold text-[var(--text-primary)]">Limited Availability</p>
                <p className="text-sm text-[var(--text-secondary)]">
                  We're onboarding a limited number of businesses per market to maintain lead
                  quality. Once we hit 8-10 qualified businesses per service type per location,
                  we close new signups for that market.
                </p>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="space-y-4">
              <Button
                variant="primary"
                size="xl"
                fullWidth
                glow={true}
                icon={<ArrowRight className="h-5 w-5" />}
                onClick={() => document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" })}
              >
                Yes, Show Me How To Get Qualified Leads
              </Button>
              <div className="flex flex-col gap-4 sm:flex-row">
                <Button variant="outline" size="lg" fullWidth icon={<Calendar className="h-5 w-5" />}>
                  Let Me Talk To Someone First
                </Button>
                <Button variant="ghost" size="lg" fullWidth icon={<FileText className="h-5 w-5" />}>
                  Send Me The Free Guide
                </Button>
              </div>
            </div>

            {/* Final Push */}
            <div className="mt-8 rounded-lg bg-[var(--text-primary)] p-6 text-white">
              <p className="text-lg">
                Qualified leads aren't luck. They're a system. For the next 30 days, you're
                covered by our guarantee. Zero risk.{" "}
                <strong>Get started today. First leads arrive within 5 days.</strong>
              </p>
            </div>
          </motion.div>

          {/* Right: Calendar Embed */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="sticky top-8 rounded-2xl bg-[var(--background-muted)] p-6 shadow-lg lg:p-8">
              <div className="mb-6 text-center">
                <h3 className="mb-2 text-2xl font-bold text-[var(--text-primary)]">
                  Book Your Demo Call
                </h3>
                <p className="text-[var(--text-secondary)]">
                  15 minutes. We'll show you exactly how many leads you can expect in your
                  market.
                </p>
              </div>
              <CalEmbed
                calLink="leadsinyourlap/demo"
                config={{ theme: "light", layout: "month_view" }}
                className="min-h-[500px]"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
