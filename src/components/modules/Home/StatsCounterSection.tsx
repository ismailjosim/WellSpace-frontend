"use client";

import { Users, Stethoscope, Video, FileCheck2 } from "lucide-react";

interface StatsCounterSectionProps {
  doctorCount?: number;
  specialtyCount?: number;
}

export default function StatsCounterSection({
  doctorCount = 0,
  specialtyCount = 0,
}: StatsCounterSectionProps) {
  const stats = [
    {
      icon: Users,
      value: doctorCount > 0 ? String(doctorCount) : "—",
      label: "Listed Clinicians",
      sublabel: "Active clinicians in our directory",
    },
    {
      icon: Stethoscope,
      value: specialtyCount > 0 ? String(specialtyCount) : "—",
      label: "Medical Specialties",
      sublabel: "Filterable inside the directory",
    },
    {
      icon: Video,
      value: "WebRTC",
      label: "Browser Video Calls",
      sublabel: "No third-party call app required",
    },
    {
      icon: FileCheck2,
      value: "RBAC",
      label: "Role-Based Dashboards",
      sublabel: "Patient, doctor, admin & pharmacy",
    },
  ];
  return (
    <section className="py-16 bg-primary/[0.06] dark:bg-slate-900/80 text-foreground border-y border-primary/15 dark:border-slate-800 relative overflow-hidden transition-colors">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 relative">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 text-center">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div
                key={i}
                className="space-y-2 p-5 rounded-2xl bg-card/90 dark:bg-slate-800/75 border border-border/80 dark:border-slate-700/80 shadow-xs"
              >
                <div className="mx-auto h-10 w-10 rounded-full bg-primary/12 text-primary flex items-center justify-center mb-3">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
                  {stat.value}
                </div>
                <div className="text-sm sm:text-base font-semibold text-foreground/90">
                  {stat.label}
                </div>
                <div className="text-xs text-muted-foreground">
                  {stat.sublabel}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
