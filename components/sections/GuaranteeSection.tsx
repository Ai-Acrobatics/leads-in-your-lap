"use client";

import { motion } from "framer-motion";
import { Shield, CheckCircle } from "lucide-react";

export function GuaranteeSection() {
  return (
    <section className="bg-[var(--primary)] py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="mx-auto max-w-4xl text-center text-white"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {/* Shield Icon */}
          <motion.div
            className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-white/10"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
          >
            <Shield className="h-12 w-12" />
          </motion.div>

          {/* Headline */}
          <h2 className="mb-6 text-3xl font-bold sm:text-4xl lg:text-5xl">
            30-Day "Zero Risk" Guarantee
          </h2>

          {/* The Promise */}
          <div className="mb-10 rounded-2xl bg-white/10 p-8 backdrop-blur-sm">
            <p className="text-xl leading-relaxed">
              Start your Leads In Your Lap subscription today. Get qualified leads
              delivered to your CRM for 30 days. If you don't get at least{" "}
              <strong>20 qualified leads</strong> that were actively searching for your
              service in your area—we'll refund{" "}
              <strong>100% of what you paid</strong>. No questions. No hassle.
            </p>
          </div>

          {/* Why We Can Offer This */}
          <div className="mb-10">
            <h3 className="mb-4 text-xl font-semibold">Why We Can Offer This</h3>
            <p className="text-lg opacity-90">
              We know our system works because we've delivered 47,382 qualified leads
              this year alone. We're confident in our qualification filters. But we also
              know you don't know us yet. So this guarantee removes all risk from trying
              us.
            </p>
          </div>

          {/* The Odds */}
          <div className="mb-10 grid gap-6 text-left sm:grid-cols-3">
            <motion.div
              className="rounded-xl bg-white/10 p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <CheckCircle className="mb-4 h-8 w-8" />
              <h4 className="mb-2 font-semibold">94% Convert</h4>
              <p className="text-sm opacity-80">
                94% of customers who get their first 20 leads convert at least 4 of
                them into conversations with actual prospects.
              </p>
            </motion.div>

            <motion.div
              className="rounded-xl bg-white/10 p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <CheckCircle className="mb-4 h-8 w-8" />
              <h4 className="mb-2 font-semibold">ROI in Days</h4>
              <p className="text-sm opacity-80">
                One closed deal typically pays for 3-6 months of your subscription.
                Most customers see ROI within the first 10 days.
              </p>
            </motion.div>

            <motion.div
              className="rounded-xl bg-white/10 p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <CheckCircle className="mb-4 h-8 w-8" />
              <h4 className="mb-2 font-semibold">Easy Refund</h4>
              <p className="text-sm opacity-80">
                Email us within 30 days. Tell us you want your refund. If leads weren't
                up to standard, refund's processed same day.
              </p>
            </motion.div>
          </div>

          {/* Final Note */}
          <p className="text-lg font-medium">
            No fight. No sales pitch. No "but wait..." Our commitment is to send you
            real leads. If we don't, we don't deserve your money.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
