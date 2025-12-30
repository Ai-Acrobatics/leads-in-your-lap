"use client";

import { type HTMLAttributes, forwardRef } from "react";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card } from "./Card";
import { Badge } from "./Badge";

export interface TestimonialCardProps extends HTMLAttributes<HTMLDivElement> {
  quote: string;
  name: string;
  title: string;
  company: string;
  avatar?: string;
  result?: string;
  rating?: number;
}

const TestimonialCard = forwardRef<HTMLDivElement, TestimonialCardProps>(
  (
    {
      className,
      quote,
      name,
      title,
      company,
      avatar,
      result,
      rating = 5,
      ...props
    },
    ref
  ) => {
    return (
      <Card
        ref={ref}
        variant="elevated"
        padding="lg"
        className={cn("relative h-full flex flex-col", className)}
        {...props}
      >
        {/* Quote Icon */}
        <div className="mb-4">
          <Quote className="h-10 w-10 text-primary/20" />
        </div>

        {/* Rating */}
        {rating && (
          <div className="flex gap-1 mb-4">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                className={cn(
                  "h-5 w-5",
                  i < rating ? "text-accent-gold fill-accent-gold" : "text-muted"
                )}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            ))}
          </div>
        )}

        {/* Quote */}
        <blockquote className="text-lg text-text-primary leading-relaxed mb-6 flex-1">
          "{quote}"
        </blockquote>

        {/* Result Badge */}
        {result && (
          <Badge variant="success" size="md" className="mb-6 w-fit">
            {result}
          </Badge>
        )}

        {/* Author Info */}
        <div className="flex items-center gap-4 pt-6 border-t border-border">
          {/* Avatar */}
          <div className="flex-shrink-0">
            {avatar ? (
              <motion.img
                src={avatar}
                alt={name}
                className="h-12 w-12 rounded-full object-cover"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2 }}
              />
            ) : (
              <div className="h-12 w-12 rounded-full bg-gradient-primary flex items-center justify-center">
                <span className="text-white font-bold text-lg">
                  {name.charAt(0)}
                </span>
              </div>
            )}
          </div>

          {/* Name and Title */}
          <div className="flex-1">
            <p className="font-semibold text-text-primary">{name}</p>
            <p className="text-sm text-text-secondary">
              {title} • {company}
            </p>
          </div>
        </div>
      </Card>
    );
  }
);

TestimonialCard.displayName = "TestimonialCard";

export { TestimonialCard };
