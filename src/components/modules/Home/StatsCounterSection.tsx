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
      sublabel: "Live count from the demo database",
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
    <section className="py-16 bg-primary text-primary-foreground relative overflow-hidden">
      {/* Ambient background circles */}
      <div className="absolute -right-20 -top-20 w-80 h-80 bg-white/5 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-white/5 rounded-full blur-2xl pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 relative">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div
                key={i}
                className="space-y-2 p-4 rounded-2xl bg-white/5 backdrop-blur-xs border border-white/10"
              >
                <div className="mx-auto h-10 w-10 rounded-full bg-white/10 flex items-center justify-center mb-3">
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div className="text-3xl sm:text-5xl font-black tracking-tight text-white">
                  {stat.value}
                </div>
                <div className="text-sm sm:text-base font-bold text-white/95">
                  {stat.label}
                </div>
                <div className="text-xs text-white/70">{stat.sublabel}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
