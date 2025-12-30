"use client";

import { Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[var(--text-primary)] py-16 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="mb-6 flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--primary)]">
                <span className="text-xl font-bold text-white">L</span>
              </div>
              <span className="text-xl font-bold">Leads In Your Lap</span>
            </div>
            <p className="text-slate-400">
              Qualified leads delivered directly to your CRM from people actively
              searching for your services.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 font-semibold">Quick Links</h4>
            <ul className="space-y-3 text-slate-400">
              <li>
                <a href="#how-it-works" className="transition-colors hover:text-white">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#pricing" className="transition-colors hover:text-white">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#faq" className="transition-colors hover:text-white">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#final-cta" className="transition-colors hover:text-white">
                  Book a Demo
                </a>
              </li>
            </ul>
          </div>

          {/* Industries */}
          <div>
            <h4 className="mb-4 font-semibold">Industries We Serve</h4>
            <ul className="space-y-3 text-slate-400">
              <li>Personal Injury Lawyers</li>
              <li>Med Spas & Aesthetics</li>
              <li>Auto Dealerships</li>
              <li>HVAC & Home Services</li>
              <li>Dental Practices</li>
              <li>Real Estate Agents</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 font-semibold">Contact Us</h4>
            <ul className="space-y-3 text-slate-400">
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-[var(--primary)]" />
                <a
                  href="mailto:support@leadsinyourlap.com"
                  className="transition-colors hover:text-white"
                >
                  support@leadsinyourlap.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-[var(--primary)]" />
                <a href="tel:+18005551234" className="transition-colors hover:text-white">
                  (800) 555-1234
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 flex-shrink-0 text-[var(--primary)]" />
                <span>Serving businesses in all 50 states</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-slate-700 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 text-sm text-slate-400 md:flex-row">
            <p>© {currentYear} Leads In Your Lap. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="/privacy" className="transition-colors hover:text-white">
                Privacy Policy
              </a>
              <a href="/terms" className="transition-colors hover:text-white">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
