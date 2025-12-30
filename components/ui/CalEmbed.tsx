"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

export interface CalEmbedProps {
  calLink: string;
  className?: string;
  config?: {
    name?: string;
    email?: string;
    notes?: string;
    theme?: "light" | "dark" | "auto";
    layout?: "month_view" | "column_view";
  };
}

/**
 * Cal.com Embed Component
 *
 * Embeds a Cal.com booking calendar inline
 *
 * @example
 * ```tsx
 * <CalEmbed
 *   calLink="yourname/30min"
 *   config={{ theme: "light" }}
 * />
 * ```
 */
export function CalEmbed({ calLink, className, config = {} }: CalEmbedProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Load Cal.com embed script
    const script = document.createElement("script");
    script.src = "https://app.cal.com/embed/embed.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      // Cleanup script on unmount
      document.body.removeChild(script);
    };
  }, []);

  useEffect(() => {
    // Initialize Cal.com embed when script loads
    if (typeof window !== "undefined" && (window as any).Cal) {
      (window as any).Cal("init", { origin: "https://app.cal.com" });
    }
  }, []);

  // Build config string for Cal.com
  const configString = new URLSearchParams(
    Object.entries(config).reduce((acc, [key, value]) => {
      if (value) acc[key] = String(value);
      return acc;
    }, {} as Record<string, string>)
  ).toString();

  const embedUrl = `https://cal.com/${calLink}${configString ? `?${configString}` : ""}`;

  return (
    <div
      ref={containerRef}
      className={cn(
        "cal-embed w-full rounded-lg overflow-hidden",
        className
      )}
    >
      <div
        data-cal-link={calLink}
        data-cal-config={JSON.stringify(config)}
        style={{ width: "100%", height: "100%", overflow: "scroll" }}
      >
        {/* Fallback iframe for non-JS environments */}
        <iframe
          src={embedUrl}
          width="100%"
          height="100%"
          frameBorder="0"
          title="Book a meeting"
          className="min-h-[600px]"
        />
      </div>
    </div>
  );
}

/**
 * Cal.com Popup Button Component
 *
 * Opens Cal.com booking in a modal popup
 *
 * @example
 * ```tsx
 * <CalPopup
 *   calLink="yourname/30min"
 *   buttonText="Schedule a Call"
 * />
 * ```
 */
export interface CalPopupProps {
  calLink: string;
  buttonText?: string;
  buttonClassName?: string;
  config?: CalEmbedProps["config"];
}

export function CalPopup({
  calLink,
  buttonText = "Book a Meeting",
  buttonClassName,
  config = {},
}: CalPopupProps) {
  useEffect(() => {
    // Load Cal.com embed script
    const script = document.createElement("script");
    script.src = "https://app.cal.com/embed/embed.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const handleClick = () => {
    if (typeof window !== "undefined" && (window as any).Cal) {
      (window as any).Cal("init", { origin: "https://app.cal.com" });
      (window as any).Cal("open", {
        calLink,
        config,
      });
    }
  };

  return (
    <button
      onClick={handleClick}
      data-cal-link={calLink}
      data-cal-config={JSON.stringify(config)}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 font-semibold transition-all duration-200 bg-primary text-white hover:bg-primary-dark shadow-md hover:shadow-lg",
        buttonClassName
      )}
    >
      {buttonText}
    </button>
  );
}
