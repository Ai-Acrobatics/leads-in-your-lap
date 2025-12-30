"use client";

import { motion } from "framer-motion";
import { AlertTriangle, DollarSign, Clock, Users } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui";

const painPoints = [
  {
    icon: AlertTriangle,
    title: "The Cold Lead Disaster",
    description:
      "You're getting leads. Lots of them. But 89% are tire-kickers who weren't actually ready to buy.",
    detail:
      "You spend 3 hours qualifying a 'lead' only to discover they're just price shopping or weren't serious to begin with.",
    cost: "10 hours/week wasted = $12,000/month in lost revenue",
  },
  {
    icon: DollarSign,
    title: "Your Ad Spend is Funding Your Competitors",
    description:
      "You're running Google Ads, Facebook, Instagram. You get clicks. But most aren't ready to buy.",
    detail:
      "You're bidding against every other business, and your cost-per-lead is $45-120 with half evaporating before they call.",
    cost: "$5,000/month generating only 4 closes = $1,250 per customer",
  },
  {
    icon: Users,
    title: "Competitors Are Stealing Your Customers",
    description:
      "Right now, someone is searching for your exact service in your city. They're ready to buy.",
    detail:
      "But if you're not capturing that intent data in real-time, your competitor is. They've already gotten quotes.",
    cost: "Miss 5 leads/month = $180,000/year in lost revenue",
  },
  {
    icon: Clock,
    title: "You're Drowning in Manual Work",
    description:
      "Manually searching directories, calling prospects cold, paying for outdated lead lists.",
    detail:
      "You're hiring admins to waste 20 hours/week hunting for 'leads.' None of it's scalable or predictable.",
    cost: "Every hour spent hunting = one hour you're not selling",
  },
];

export function ProblemSection() {
  return (
    <section className="bg-white py-20 lg:py-32">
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
            The $127,000 Lead Leak
          </span>
          <h2 className="mb-6 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
            Why Most Local Businesses Are{" "}
            <span className="text-red-500">Hemorrhaging Money</span> on Leads
            That Never Close
          </h2>
        </motion.div>

        {/* Pain Point Cards */}
        <div className="grid gap-8 md:grid-cols-2">
          {painPoints.map((point, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card variant="outlined" padding="lg" className="h-full">
                <CardHeader>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-red-100">
                    <point.icon className="h-6 w-6 text-red-500" />
                  </div>
                  <CardTitle className="text-xl">{point.title}</CardTitle>
                  <CardDescription className="text-base">
                    {point.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="mb-4 text-[var(--text-secondary)]">
                    {point.detail}
                  </p>
                  <div className="rounded-lg bg-red-50 p-4">
                    <p className="text-sm font-semibold text-red-600">
                      💸 The Real Cost: {point.cost}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
