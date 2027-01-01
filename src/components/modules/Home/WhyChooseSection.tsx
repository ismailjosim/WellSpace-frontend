"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  ShieldCheck,
  Lock,
  Clock,
  FileCheck2,
  Award,
  HeartPulse,
} from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Admin Credential Review",
    description:
      "Clinician accounts support license numbers, specialty tagging, and admin approval workflows before appearing publicly.",
  },
  {
    icon: Lock,
    title: "Role-Based Access & Auth",
    description:
      "Protected with HTTP-only JWT cookies, separate MFA/reset tokens, and server-side role and record ownership checks.",
  },
  {
    icon: Clock,
    title: "Slot-Based Appointment Booking",
    description:
      "Patients pick directly from published doctor schedules with appointment status tracking and cancellation controls.",
  },
  {
    icon: FileCheck2,
    title: "Digital Prescriptions & Records",
    description:
      "Clinicians issue structured prescriptions with dosage instructions that patients can view and print from their dashboard.",
  },
  {
    icon: Award,
    title: "Browser Video Consultations",
    description:
      "Join WebRTC video calls with screen sharing and real-time chat right inside the app — no external call app required.",
  },
  {
    icon: HeartPulse,
    title: "Transparent BDT Pricing",
    description:
      "Consultation fees are shown upfront in BDT (৳) with Stripe test-mode checkout and Cash on Delivery for medicine orders.",
  },
];

export default function WhyChooseSection() {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 min-w-0">
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <Badge
            variant="outline"
            className="rounded-full px-4 py-1 text-primary border-primary/30 bg-primary/5 font-semibold uppercase tracking-wider text-[11px]"
          >
            Clinical Reliability
          </Badge>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground">
            Core Features of{" "}
            <span className="bg-linear-to-r from-primary to-cyan-500 bg-clip-text text-transparent">
              WellSpace
            </span>
          </h2>
          <p className="text-muted-foreground text-base leading-relaxed">
            Built as a full-stack telehealth demo combining scheduling, WebRTC
            video calls, prescriptions, and role-based dashboards.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <Card
                key={idx}
                className="rounded-2xl border border-border/60 bg-card hover:border-primary/40 hover:shadow-md transition-all duration-300"
              >
                <CardContent className="p-6 space-y-4">
                  <div className="h-12 w-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
