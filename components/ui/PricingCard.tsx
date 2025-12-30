"use client";

import { type HTMLAttributes, forwardRef } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card } from "./Card";
import { Badge } from "./Badge";
import { Button } from "./Button";

export interface PricingFeature {
  text: string;
  included: boolean;
}

export interface PricingCardProps extends HTMLAttributes<HTMLDivElement> {
  name: string;
  price: number | string;
  period?: string;
  description: string;
  features: PricingFeature[];
  ctaText?: string;
  ctaLink?: string;
  popular?: boolean;
  onCtaClick?: () => void;
}

const PricingCard = forwardRef<HTMLDivElement, PricingCardProps>(
  (
    {
      className,
      name,
      price,
      period = "mo",
      description,
      features,
      ctaText = "Get Started",
      popular = false,
      onCtaClick,
      ...props
    },
    ref
  ) => {
    return (
      <Card
        ref={ref}
        variant={popular ? "highlight" : "default"}
        padding="lg"
        className={cn(
          "relative flex flex-col h-full",
          className
        )}
        {...props}
      >
        {popular && (
          <Badge
            variant="primary"
            className="absolute -top-3 left-1/2 -translate-x-1/2"
          >
            Most Popular
          </Badge>
        )}

        <div className="flex-1">
          {/* Header */}
          <div className="mb-6">
            <h3 className="text-2xl font-bold text-text-primary mb-2">{name}</h3>
            <p className="text-text-secondary text-base">{description}</p>
          </div>

          {/* Price */}
          <div className="mb-8">
            <div className="flex items-baseline gap-1">
              <span className="text-5xl font-bold text-text-primary">
                ${typeof price === "number" ? price.toLocaleString() : price}
              </span>
              <span className="text-text-secondary text-lg">/{period}</span>
            </div>
          </div>

          {/* Features */}
          <ul className="space-y-4 mb-8">
            {features.map((feature, index) => (
              <motion.li
                key={index}
                className="flex items-start gap-3"
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Check
                  className={cn(
                    "h-5 w-5 flex-shrink-0 mt-0.5",
                    feature.included
                      ? "text-primary"
                      : "text-muted-foreground opacity-40"
                  )}
                />
                <span
                  className={cn(
                    "text-base",
                    feature.included
                      ? "text-text-primary"
                      : "text-muted-foreground line-through"
                  )}
                >
                  {feature.text}
                </span>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* CTA Button */}
        <Button
          variant={popular ? "primary" : "outline"}
          size="lg"
          onClick={onCtaClick}
          className="w-full"
        >
          {ctaText}
        </Button>
      </Card>
    );
  }
);

PricingCard.displayName = "PricingCard";

export { PricingCard };
