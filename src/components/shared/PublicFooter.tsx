"use client";

import Link from "next/link";
import { ShieldCheck, Lock, Activity } from "lucide-react";
import { BrandLogo } from "./BrandLogo";

const PublicFooter = () => {
  const companyLinks = [
    { name: "About Us", href: "/about" },
    { name: "Consultation", href: "/consultation" },
    { name: "Health Plans", href: "/health-plans" },
    { name: "Medicine Store", href: "/medicine" },
  ];

  const supportLinks = [
    { name: "FAQ", href: "/faq" },
    { name: "Contact Support", href: "/contact" },
    { name: "Diagnostic Centers", href: "/diagnostics" },
    { name: "NGO Partners", href: "/ngos" },
  ];

  const legalLinks = [
    { name: "Terms of Service", href: "/terms" },
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Refund & Cancellation", href: "/refund-policy" },
    { name: "Patient Rights & Consent", href: "/patient-rights" },
    { name: "Medical Disclaimer", href: "/disclaimer" },
  ];

  return (
    <footer className="relative border-t border-border/40 bg-card/60 backdrop-blur-md text-card-foreground">
      {/* Top ambient highlight line */}
      <div className="absolute top-0 inset-x-0 h-px bg-linear-to-r from-transparent via-primary/40 to-transparent" />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-14 min-w-0">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10">
          {/* Brand & Mission */}
          <div className="space-y-4 md:col-span-2">
            <BrandLogo href="/" textSize="xl" />
            <p className="text-muted-foreground text-sm leading-relaxed max-w-sm">
              Full-stack telehealth portfolio project featuring appointment
              scheduling, browser-based WebRTC video calls, prescriptions, and
              role-based dashboards.
            </p>

            {/* Demo Project Notice */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-medium text-foreground">
              <span className="relative flex h-2 w-2">
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              <span>Demo Project · Sample Data</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground mb-4">
              Platform
            </h3>
            <ul className="space-y-2.5">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground text-sm transition-colors duration-150"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground mb-4">
              Resources
            </h3>
            <ul className="space-y-2.5">
              {supportLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground text-sm transition-colors duration-150"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Trust & Compliance */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground mb-4">
              Compliance
            </h3>
            <ul className="space-y-2.5">
              {legalLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground text-sm transition-colors duration-150"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4 pt-4 border-t border-border/40 space-y-2">
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                <span>Role-Based Access Control</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Lock className="h-3.5 w-3.5 text-primary" />
                <span>Stripe Test / COD Payments</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border/40 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-muted-foreground gap-3">
          <p>
            © 2027 WellSpace Demo Project. Not for real medical emergencies.
          </p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-primary">
              <Activity className="h-3.5 w-3.5" />
              <span>Demo Portfolio Build</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default PublicFooter;
