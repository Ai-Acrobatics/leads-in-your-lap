# UI Component Library

Production-ready component library for "Leads In Your Lap" built with Next.js 15, React 19, Tailwind CSS 4, Framer Motion, and Radix UI.

## Tech Stack

- **Next.js 15** - App Router with Server Components
- **React 19** - Latest React features
- **TypeScript** - Type safety
- **Tailwind CSS 4** - Utility-first styling
- **Framer Motion** - Smooth animations
- **Radix UI** - Accessible primitives
- **Lucide React** - Modern icons

## Color System

All colors are defined in `app/globals.css` as CSS custom properties:

```css
--primary: #059669         /* Emerald green */
--primary-light: #10B981
--primary-dark: #047857
--secondary: #0D9488       /* Teal */
--accent-gold: #F59E0B
--background: #F8FAFC
--text-primary: #0F172A
--text-secondary: #475569
```

## Components

### Button

Versatile button component with multiple variants and sizes.

```tsx
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";

// Primary button
<Button variant="primary" size="lg">
  Get Started
</Button>

// With icon
<Button
  variant="gradient"
  icon={<ArrowRight className="h-5 w-5" />}
  iconPosition="right"
>
  Learn More
</Button>
```

**Variants**: `primary`, `secondary`, `ghost`, `outline`, `gradient`
**Sizes**: `sm`, `md`, `lg`

### Card

Flexible card component with hover effects.

```tsx
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/Card";

<Card variant="elevated" hover="lift">
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
    <CardDescription>Supporting description text</CardDescription>
  </CardHeader>
  <CardContent>
    <p>Your content here</p>
  </CardContent>
</Card>
```

**Variants**: `default`, `elevated`, `ghost`, `outline`
**Hover**: `none`, `lift`, `glow`
**Padding**: `none`, `sm`, `md`, `lg`

### Badge

Small status indicators and labels.

```tsx
import { Badge } from "@/components/ui/Badge";

<Badge variant="success">Verified</Badge>
<Badge variant="gradient">Popular</Badge>
```

**Variants**: `default`, `secondary`, `success`, `warning`, `outline`, `solid`, `gradient`
**Sizes**: `sm`, `md`, `lg`

### Accordion

Collapsible content panels for FAQs.

```tsx
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/Accordion";

<Accordion type="single" collapsible>
  <AccordionItem value="item-1">
    <AccordionTrigger>How does it work?</AccordionTrigger>
    <AccordionContent>
      Our proven process delivers qualified leads directly to your inbox.
    </AccordionContent>
  </AccordionItem>
</Accordion>
```

### PricingCard

Complete pricing card with features list.

```tsx
import { PricingCard } from "@/components/ui/PricingCard";

<PricingCard
  name="Professional"
  price={299}
  period="mo"
  description="Perfect for growing businesses"
  popular={true}
  features={[
    { text: "Up to 100 leads/month", included: true },
    { text: "Advanced targeting", included: true },
    { text: "Priority support", included: false },
  ]}
  ctaText="Start Free Trial"
  onCtaClick={() => console.log("CTA clicked")}
/>
```

### TestimonialCard

Customer testimonial with avatar and results.

```tsx
import { TestimonialCard } from "@/components/ui/TestimonialCard";

<TestimonialCard
  quote="This service transformed our lead generation. We're closing 3x more deals!"
  name="Sarah Johnson"
  title="CEO"
  company="TechStart Inc"
  result="300% increase in qualified leads"
  rating={5}
/>
```

### CalEmbed

Cal.com integration for booking meetings.

```tsx
import { CalEmbed, CalPopup } from "@/components/ui/CalEmbed";

// Inline embed
<CalEmbed
  calLink="yourname/30min"
  config={{ theme: "light" }}
/>

// Popup button
<CalPopup
  calLink="yourname/30min"
  buttonText="Book a Strategy Call"
/>
```

## Utilities

### cn() - Class Name Utility

Merge Tailwind classes with conflict resolution:

```tsx
import { cn } from "@/lib/utils";

<div className={cn(
  "base-class",
  isActive && "active-class",
  className
)} />
```

## Animation Utilities

Global animation classes in `globals.css`:

```css
.animate-fade-in-up    /* Fade in with upward motion */
.animate-pulse-glow    /* Pulsing glow effect */
.gradient-text         /* Gradient text effect */
.gradient-primary      /* Primary gradient background */
.gradient-accent       /* Accent gradient background */
.shadow-glow          /* Glow shadow effect */
```

## Usage Example

Complete page section:

```tsx
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { ArrowRight } from "lucide-react";

export default function FeaturesSection() {
  return (
    <section className="section-padding bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Badge variant="gradient" size="lg">Features</Badge>
          <h2 className="text-4xl font-bold mt-4 gradient-text">
            Everything You Need
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Card variant="elevated" hover="lift">
            <CardHeader>
              <CardTitle>Feature One</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Description of the feature</p>
            </CardContent>
          </Card>

          {/* More cards... */}
        </div>

        <div className="text-center mt-12">
          <Button
            variant="gradient"
            size="lg"
            icon={<ArrowRight />}
            iconPosition="right"
          >
            Get Started Now
          </Button>
        </div>
      </div>
    </section>
  );
}
```

## Best Practices

1. **Performance**: All components use React.forwardRef and are optimized for re-renders
2. **Accessibility**: Built on Radix UI primitives with ARIA support
3. **Animations**: Framer Motion provides 60fps smooth animations
4. **Type Safety**: Full TypeScript support with exported types
5. **Responsive**: Mobile-first design with responsive variants

## File Structure

```
components/ui/
├── Accordion.tsx          # Collapsible FAQ component
├── Badge.tsx             # Status badges and labels
├── Button.tsx            # Interactive buttons
├── CalEmbed.tsx          # Cal.com integration
├── Card.tsx              # Content cards
├── PricingCard.tsx       # Pricing tier cards
├── TestimonialCard.tsx   # Customer testimonials
├── index.ts              # Barrel exports
└── README.md             # This file

lib/
└── utils.ts              # Utility functions

app/
└── globals.css           # Global styles and variables
```

## Contributing

When adding new components:

1. Use TypeScript with proper types
2. Export component and props interface
3. Add to `index.ts` barrel export
4. Use `cn()` for className merging
5. Follow existing naming conventions
6. Include JSDoc comments
7. Support dark mode if applicable

## License

Proprietary - Leads In Your Lap
