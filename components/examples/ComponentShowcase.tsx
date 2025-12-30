"use client";

import {
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  Badge,
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
  PricingCard,
  TestimonialCard,
  CalEmbed,
} from "@/components/ui";
import { ArrowRight, Sparkles, Check } from "lucide-react";

/**
 * Component Showcase
 *
 * Demonstrates all UI components in action
 * Copy these examples to build your landing page
 */
export default function ComponentShowcase() {
  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-7xl mx-auto space-y-24">
        {/* Buttons Section */}
        <section>
          <h2 className="text-3xl font-bold mb-8">Buttons</h2>
          <div className="flex flex-wrap gap-4">
            <Button variant="primary" size="lg">
              Primary Button
            </Button>
            <Button variant="secondary" size="lg">
              Secondary Button
            </Button>
            <Button variant="outline" size="lg">
              Outline Button
            </Button>
            <Button variant="ghost" size="lg">
              Ghost Button
            </Button>
            <Button
              variant="primary"
              size="lg"
              icon={<ArrowRight className="h-5 w-5" />}
              iconPosition="right"
            >
              With Icon
            </Button>
          </div>
        </section>

        {/* Badges Section */}
        <section>
          <h2 className="text-3xl font-bold mb-8">Badges</h2>
          <div className="flex flex-wrap gap-4">
            <Badge variant="primary">Primary</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="success">Success</Badge>
            <Badge variant="warning">Warning</Badge>
            <Badge variant="gold">Gold</Badge>
            <Badge variant="muted">Muted</Badge>
            <Badge variant="primary" size="lg">
              Large Badge
            </Badge>
          </div>
        </section>

        {/* Cards Section */}
        <section>
          <h2 className="text-3xl font-bold mb-8">Cards</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Card variant="default">
              <CardHeader>
                <CardTitle>Default Card</CardTitle>
                <CardDescription>
                  Standard card with border and subtle shadow
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p>Perfect for displaying content in a contained area.</p>
              </CardContent>
            </Card>

            <Card variant="elevated">
              <CardHeader>
                <CardTitle>Elevated Card</CardTitle>
                <CardDescription>
                  Card with enhanced shadow and hover lift
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p>Great for highlighting important content.</p>
              </CardContent>
            </Card>

            <Card variant="highlight">
              <CardHeader>
                <CardTitle>Highlight Card</CardTitle>
                <CardDescription>
                  Card with primary border and glow effect
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p>Perfect for featured or premium items.</p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Pricing Cards Section */}
        <section>
          <h2 className="text-3xl font-bold mb-8">Pricing Cards</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <PricingCard
              name="Starter"
              price={99}
              period="mo"
              description="Perfect for small businesses"
              features={[
                { text: "Up to 50 leads/month", included: true },
                { text: "Basic targeting", included: true },
                { text: "Email support", included: true },
                { text: "Advanced analytics", included: false },
                { text: "Priority support", included: false },
              ]}
              ctaText="Start Free Trial"
            />

            <PricingCard
              name="Professional"
              price={299}
              period="mo"
              description="For growing businesses"
              popular={true}
              features={[
                { text: "Up to 200 leads/month", included: true },
                { text: "Advanced targeting", included: true },
                { text: "Priority email support", included: true },
                { text: "Advanced analytics", included: true },
                { text: "Dedicated account manager", included: false },
              ]}
              ctaText="Get Started Now"
            />

            <PricingCard
              name="Enterprise"
              price="Custom"
              period="mo"
              description="For large organizations"
              features={[
                { text: "Unlimited leads", included: true },
                { text: "Custom targeting", included: true },
                { text: "24/7 phone support", included: true },
                { text: "Advanced analytics", included: true },
                { text: "Dedicated account manager", included: true },
              ]}
              ctaText="Contact Sales"
            />
          </div>
        </section>

        {/* Testimonials Section */}
        <section>
          <h2 className="text-3xl font-bold mb-8">Testimonials</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <TestimonialCard
              quote="This service completely transformed our lead generation. We went from 10 leads per month to over 100 qualified prospects!"
              name="Sarah Johnson"
              title="CEO"
              company="TechStart Inc"
              result="10x lead increase"
              rating={5}
            />

            <TestimonialCard
              quote="The quality of leads is outstanding. Our conversion rate has tripled since we started using this service."
              name="Michael Chen"
              title="Marketing Director"
              company="Growth Labs"
              result="3x conversion rate"
              rating={5}
            />
          </div>
        </section>

        {/* Accordion Section */}
        <section>
          <h2 className="text-3xl font-bold mb-8">FAQ Accordion</h2>
          <div className="max-w-3xl">
            <Accordion type="single" collapsible>
              <AccordionItem value="item-1">
                <AccordionTrigger>
                  How does the lead generation process work?
                </AccordionTrigger>
                <AccordionContent>
                  Our proven system identifies and qualifies potential customers
                  based on your specific criteria, then delivers them directly
                  to your inbox. You only pay for qualified leads that match
                  your target audience.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2">
                <AccordionTrigger>
                  What is your refund policy?
                </AccordionTrigger>
                <AccordionContent>
                  We offer a 30-day money-back guarantee. If you're not
                  satisfied with the quality of leads, we'll provide a full
                  refund - no questions asked.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3">
                <AccordionTrigger>
                  How quickly will I start receiving leads?
                </AccordionTrigger>
                <AccordionContent>
                  Most customers receive their first qualified leads within 48
                  hours of setting up their account. Our AI-powered system
                  starts working immediately to identify the best prospects for
                  your business.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4">
                <AccordionTrigger>
                  Can I customize my lead criteria?
                </AccordionTrigger>
                <AccordionContent>
                  Absolutely! You have full control over your lead targeting
                  criteria including industry, company size, location, and more.
                  Our advanced filtering ensures you only receive the most
                  relevant prospects.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>

        {/* Cal.com Embed Section */}
        <section>
          <h2 className="text-3xl font-bold mb-8">Cal.com Integration</h2>
          <div className="max-w-4xl mx-auto">
            <Card variant="elevated" padding="lg">
              <CardHeader className="text-center">
                <Badge variant="gold" size="lg" className="mx-auto mb-4">
                  Free Strategy Session
                </Badge>
                <CardTitle className="text-3xl">
                  Book Your Free Consultation
                </CardTitle>
                <CardDescription className="text-lg">
                  Discover how we can 10x your lead generation in just 30 days
                </CardDescription>
              </CardHeader>
              <CardContent>
                {/* Replace with your actual Cal.com link */}
                <div className="bg-muted rounded-lg p-8 text-center">
                  <p className="text-text-secondary mb-4">
                    Cal.com embed would appear here
                  </p>
                  <code className="text-sm bg-white px-4 py-2 rounded">
                    &lt;CalEmbed calLink="yourname/30min" /&gt;
                  </code>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Complete CTA Section Example */}
        <section className="bg-gradient-to-br from-primary to-secondary text-white rounded-3xl p-12">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <Badge variant="gold" size="lg">
              Limited Time Offer
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold">
              Ready to 10x Your Lead Flow?
            </h2>
            <p className="text-xl text-white/90">
              Join 500+ businesses already crushing their lead generation goals
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button
                variant="gold"
                size="xl"
                icon={<Sparkles className="h-6 w-6" />}
                iconPosition="left"
              >
                Start Free Trial
              </Button>
              <Button
                variant="outline"
                size="xl"
                className="border-white text-white hover:bg-white hover:text-primary"
              >
                Watch Demo
              </Button>
            </div>
            <div className="flex items-center justify-center gap-6 pt-6">
              <div className="flex items-center gap-2">
                <Check className="h-5 w-5" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="h-5 w-5" />
                <span>Cancel anytime</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
