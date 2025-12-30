"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle, Zap } from "lucide-react";
import { Button, Badge } from "@/components/ui";

export function HeroSection() {
  const stats = [
    { text: "47,382 qualified leads delivered this month alone" },
    { text: "94% of leads convert to meetings (vs. 6% industry average)" },
    { text: "Used by 1,247 local businesses in 48 states" },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[var(--background)] to-white py-20 lg:py-32">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-[var(--primary)]/5 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-[var(--secondary)]/5 blur-3xl" />
      </div>

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge variant="primary" size="lg" className="mb-6">
              <Zap className="h-4 w-4" />
              For Local Businesses Ready to Stop Wasting Money on Tire-Kickers
            </Badge>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            className="mb-6 text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Stop Chasing Dead-End Leads.{" "}
            <span className="text-[var(--primary)]">
              Start Converting Real Buyers
            </span>{" "}
            Who Are Already Searching for You Right Now.
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            className="mx-auto mb-10 max-w-2xl text-lg text-[var(--text-secondary)] sm:text-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Get qualified leads delivered directly to your CRM from people actively
            looking for your exact service in your exact location—ready to buy, not just browsing.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col items-center justify-center gap-4 sm:flex-row"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Button
              variant="primary"
              size="xl"
              glow={true}
              icon={<ArrowRight className="h-5 w-5" />}
              onClick={() => document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" })}
            >
              Show Me How to Get Started
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" })}
            >
              See How It Works
            </Button>
          </motion.div>

          {/* Social Proof Stats */}
          <motion.div
            className="mt-16 grid gap-4 sm:grid-cols-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            {stats.map((stat, index) => (
              <div
                key={index}
                className="flex items-center justify-center gap-2 text-[var(--text-secondary)]"
              >
                <CheckCircle className="h-5 w-5 text-[var(--primary)]" />
                <span className="text-sm sm:text-base">{stat.text}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
