/**
 * UI Component Library for Leads In Your Lap
 *
 * Production-ready components built with:
 * - Next.js 15 + React 19
 * - Tailwind CSS 4
 * - Framer Motion
 * - Radix UI
 */

export { Button, buttonVariants } from "./Button";
export type { ButtonProps } from "./Button";

export {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "./Card";
export type { CardProps } from "./Card";

export { Badge, badgeVariants } from "./Badge";
export type { BadgeProps } from "./Badge";

export {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "./Accordion";

export { PricingCard } from "./PricingCard";
export type { PricingCardProps, PricingFeature } from "./PricingCard";

export { TestimonialCard } from "./TestimonialCard";
export type { TestimonialCardProps } from "./TestimonialCard";

export { CalEmbed, CalPopup } from "./CalEmbed";
export type { CalEmbedProps, CalPopupProps } from "./CalEmbed";
