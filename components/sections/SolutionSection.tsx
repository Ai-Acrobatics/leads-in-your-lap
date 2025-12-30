"use client";

import { motion } from "framer-motion";
import { Zap, MapPin, Filter, Database, Clock } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Real-Time Intent Data",
    description:
      "We're not scraping old lists or guessing. We're capturing live searches from people actively looking for your service. This isn't 'interest.' This is immediate buying intent.",
  },
  {
    icon: MapPin,
    title: "Hyper-Local Targeting",
    description:
      "You don't want leads from 3 states over. We deliver leads from exactly the neighborhoods and zip codes where you operate.",
  },
  {
    icon: Filter,
    title: "Vertical-Specific Qualification",
    description:
      "A lawyer needs different leads than a med spa needs different leads than a car dealer. We've built qualification filters for 47 different industries.",
  },
  {
    icon: Database,
    title: "Direct CRM Integration",
    description:
      "No lead forms. No manual data entry. No waiting. Qualified leads hit your CRM instantly, formatted and ready to contact.",
  },
  {
    icon: Clock,
    title: "Real-Time Delivery",
    description:
      "You get leads within minutes of them searching—not days later. Call them while they're still in buying mode.",
  },
];

export function SolutionSection() {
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
            The Unfair Advantage
          </span>
          <h2 className="mb-6 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
            What If You Could Get Leads That Were{" "}
            <span className="text-[var(--primary)]">Already Looking for You</span>
            —Delivered Before Your Competitors Even Know They Exist?
          </h2>
        </motion.div>

        {/* The Aha Moment */}
        <motion.div
          className="mx-auto mb-16 max-w-3xl rounded-2xl bg-white p-8 shadow-lg lg:p-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <p className="mb-6 text-lg text-[var(--text-secondary)]">
            Most lead generation is backwards. Businesses buy random contact lists
            and cold-call prospects who never asked for anything.{" "}
            <strong className="text-[var(--text-primary)]">
              That's why it feels gross and converts like garbage.
            </strong>
          </p>
          <p className="mb-6 text-xl font-semibold text-[var(--primary)]">
            We do the opposite.
          </p>
          <p className="text-lg text-[var(--text-secondary)]">
            We capture <em>real-time intent data</em>. That means we identify people
            actively searching for exactly what you sell, in exactly the location you
            serve, <strong className="text-[var(--text-primary)]">right in this moment</strong>.
            Then we deliver those leads directly to your CRM—fully qualified, ready to
            close, and yours to contact before anyone else does.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="rounded-2xl bg-white p-8 shadow-sm transition-all duration-300 hover:shadow-md"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--primary)]/10">
                <feature.icon className="h-6 w-6 text-[var(--primary)]" />
              </div>
              <h3 className="mb-3 text-xl font-bold text-[var(--text-primary)]">
                {feature.title}
              </h3>
              <p className="text-[var(--text-secondary)]">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Bottom Callout */}
        <motion.div
          className="mx-auto mt-16 max-w-3xl text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="rounded-2xl bg-[var(--primary)] p-8 text-white lg:p-12">
            <h3 className="mb-4 text-2xl font-bold">What Makes This Different</h3>
            <p className="text-lg opacity-90">
              Other lead gen companies sell you <strong>volume</strong>. We sell you{" "}
              <strong>quality at scale</strong>. They give you 500 leads and hope 20
              convert. We give you 50 leads and 47 convert because every single one was
              actively searching for your exact service.
            </p>
            <p className="mt-4 text-xl font-semibold">
              That's not luck. That's precision.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
