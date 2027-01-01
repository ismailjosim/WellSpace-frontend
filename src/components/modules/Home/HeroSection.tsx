"use client";

import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import {
  Search,
  Calendar,
  Star,
  Sparkles,
  Loader2,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

gsap.registerPlugin(useGSAP);
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  AISuggestionResult,
  fetchAIDoctorSuggestion,
} from "@/lib/ai-suggestion-client";

import slide01 from "@/assets/images/slide-01.jpeg";
import slide02 from "@/assets/images/slide-02.jpeg";
import slide03 from "@/assets/images/slide-03.jpeg";
import slide04 from "@/assets/images/slide-04.jpeg";

export default function HeroSection() {
  const heroScopeRef = useRef<HTMLElement>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [symptoms, setSymptoms] = useState("");
  const [isLoadingSuggestion, setIsLoadingSuggestion] = useState(false);
  const [aiSuggestion, setAiSuggestion] = useState<AISuggestionResult | null>(
    null,
  );
  const [aiError, setAiError] = useState("");

  const backgroundImages = [slide01, slide02, slide03, slide04];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".hero-stagger", {
          y: 18,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "transform,opacity",
        });
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(".hero-stagger", { opacity: 1, y: 0 });
      });
      return () => mm.revert();
    },
    { scope: heroScopeRef },
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % backgroundImages.length);
    }, 10000);
    return () => clearInterval(timer);
  }, [backgroundImages.length]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const handleGetRecommendations = async () => {
    if (symptoms.trim().length < 5) {
      setAiError("Please describe your symptoms with at least 5 characters.");
      setAiSuggestion(null);
      return;
    }

    setIsLoadingSuggestion(true);
    setAiError("");
    setAiSuggestion(null);

    try {
      const response = await fetchAIDoctorSuggestion(symptoms);
      setAiSuggestion(response);
    } catch (error) {
      setAiError(
        error instanceof Error
          ? error.message
          : "Failed to get AI recommendations.",
      );
    } finally {
      setIsLoadingSuggestion(false);
    }
  };

  return (
    <section
      ref={heroScopeRef}
      className="relative w-full min-h-[88vh] flex justify-center items-center py-14 sm:py-16 overflow-hidden bg-slate-950"
    >
      {/* Background Images & Sophisticated 2026 Overlay */}
      <div className="absolute inset-0">
        {backgroundImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide
                ? "opacity-100 scale-100"
                : "opacity-0 scale-105"
            } transition-transform duration-10000`}
          >
            <Image
              src={image}
              alt={`Clinical Background ${index + 1}`}
              fill
              priority={index === 0}
              sizes="100vw"
              className="w-full h-full object-cover"
            />
            {/* Ambient Radial Gradient Overlay */}
            <div className="absolute inset-0 bg-linear-to-r from-slate-950/90 via-slate-900/80 to-slate-950/70" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(14,165,233,0.3)_0%,transparent_60%)]" />
          </div>
        ))}
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Vision & Calls to Action */}
          <div className="lg:col-span-7 space-y-6 text-white">
            {/* Calm Telehealth Status Pill */}
            <div className="hero-stagger inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 max-w-full">
              <span className="h-2 w-2 rounded-full bg-teal-300 shrink-0" />
              <span className="text-xs font-medium text-teal-100">
                Digital Telehealth · Browser Video Consults
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="hero-stagger text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.12] text-white">
              Calm, Connected Care From Anywhere
            </h1>

            {/* Description */}
            <p className="hero-stagger text-base sm:text-lg text-slate-200 max-w-xl leading-relaxed">
              Describe your symptoms to explore matching specialties, browse
              available clinicians, and schedule browser-based video visits in
              one workspace.
            </p>

            {/* Action Buttons */}
            <div className="hero-stagger flex flex-col sm:flex-row gap-3 pt-2 w-full sm:w-auto">
              <Link href="/consultation" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  className="w-full sm:w-auto rounded-full px-7 py-5.5 text-sm sm:text-base font-semibold bg-teal-600 hover:bg-teal-500 text-white shadow-lg transition-colors cursor-pointer"
                >
                  <Search className="w-4 h-4 sm:w-5 sm:h-5 mr-1.5" />
                  Find Your Specialist
                </Button>
              </Link>

              <Link href="#specialties" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto rounded-full px-7 py-5.5 text-sm sm:text-base font-semibold bg-white/10 hover:bg-white/20 border-white/30 text-white backdrop-blur-md transition-colors cursor-pointer"
                >
                  <Calendar className="w-4 h-4 sm:w-5 sm:h-5 mr-1.5" />
                  Explore Specialties
                </Button>
              </Link>
            </div>

            {/* Platform Highlights */}
            <div className="hero-stagger pt-6 border-t border-white/15 grid grid-cols-3 gap-2 sm:gap-6 max-w-lg">
              <div>
                <div className="text-xl sm:text-3xl font-extrabold text-white">
                  3 Roles
                </div>
                <div className="text-[11px] sm:text-xs text-slate-300/80 mt-0.5">
                  Patient, Doctor & Admin
                </div>
              </div>
              <div>
                <div className="text-xl sm:text-3xl font-extrabold text-white">
                  WebRTC
                </div>
                <div className="text-[11px] sm:text-xs text-slate-300/80 mt-0.5">
                  Browser Video Calls
                </div>
              </div>
              <div>
                <div className="flex items-center gap-1">
                  <span className="text-xl sm:text-3xl font-extrabold text-white">
                    BDT
                  </span>
                  <Star className="w-4 h-4 sm:w-5 sm:h-5 fill-amber-400 text-amber-400" />
                </div>
                <div className="text-[11px] sm:text-xs text-slate-300/80 mt-0.5">
                  Transparent Pricing
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: AI Doctor Finder Card */}
          <div className="hero-stagger lg:col-span-5 flex justify-center lg:justify-end">
            <Card className="w-full max-w-md rounded-3xl border border-white/20 bg-slate-900/80 backdrop-blur-xl shadow-2xl text-white overflow-hidden p-6 sm:p-7 space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-teal-500/20 text-teal-300 border border-teal-500/30">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <CardTitle className="text-lg font-bold text-white">
                      AI Doctor Match
                    </CardTitle>
                    <p className="text-[11px] text-teal-300/80 font-medium">
                      MedMatch™ Clinical Engine
                    </p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  Online
                </span>
              </div>

              <CardContent className="p-0 space-y-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="hero-symptoms"
                    className="text-xs font-semibold tracking-wide text-slate-200"
                  >
                    What symptoms are you experiencing?
                  </label>
                  <Input
                    id="hero-symptoms"
                    type="text"
                    placeholder="e.g. persistent migraine, fever, joint pain..."
                    value={symptoms}
                    onChange={(e) => setSymptoms(e.target.value)}
                    className="h-12 bg-white/10 border-white/25 text-white placeholder:text-slate-300 rounded-xl focus:border-teal-300 focus:ring-2 focus:ring-teal-300/40"
                  />
                </div>

                <Button
                  size="lg"
                  onClick={handleGetRecommendations}
                  disabled={isLoadingSuggestion || symptoms.trim().length < 5}
                  className="w-full py-5 rounded-xl font-semibold bg-linear-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white shadow-md shadow-cyan-500/25 transition-all duration-300"
                >
                  {isLoadingSuggestion ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Analyzing Clinical Data...
                    </>
                  ) : (
                    <>
                      <span>Match Specialists with AI</span>
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>

                {/* AI Recommendation Result Box */}
                {(aiError || aiSuggestion) && (
                  <div className="rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-md space-y-3">
                    {aiError ? (
                      <p className="text-xs text-rose-200 font-medium">
                        {aiError}
                      </p>
                    ) : (
                      <div className="space-y-3">
                        <div className="text-xs text-teal-200 font-medium flex items-center gap-1.5">
                          <ShieldCheck className="h-3.5 w-3.5 text-teal-300" />
                          <span>AI Assessment Complete</span>
                        </div>
                        <p className="text-xs text-slate-200 leading-relaxed line-clamp-3">
                          {aiSuggestion?.reasoning ||
                            "Based on your symptoms, we matched recommended medical specialists."}
                        </p>
                        {aiSuggestion?.recommendedDoctors &&
                          aiSuggestion.recommendedDoctors.length > 0 && (
                            <div className="grid gap-2 pt-1">
                              {aiSuggestion.recommendedDoctors
                                .slice(0, 2)
                                .map((doctor) => (
                                  <div
                                    key={doctor.id || doctor.name}
                                    className="flex items-center justify-between rounded-xl bg-white/15 px-3 py-2 border border-white/10"
                                  >
                                    <div>
                                      <p className="text-xs font-bold text-white">
                                        {doctor.name || "Specialist"}
                                      </p>
                                      <p className="text-[11px] text-teal-200">
                                        {doctor.designation ||
                                          doctor.qualification ||
                                          "Specialist"}
                                      </p>
                                    </div>
                                    <Link href="/consultation">
                                      <span className="text-[11px] font-semibold text-white hover:text-teal-200 underline">
                                        View
                                      </span>
                                    </Link>
                                  </div>
                                ))}
                            </div>
                          )}
                      </div>
                    )}
                  </div>
                )}

                <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-300/80 pt-1">
                  <Sparkles className="w-3.5 h-3.5 text-teal-300 shrink-0" />
                  <span>
                    AI-assisted specialty suggestions — not a medical diagnosis.
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-1.5 z-20">
        {backgroundImages.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => goToSlide(index)}
            className="flex h-7 min-w-7 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-white"
            aria-label={`Go to slide ${index + 1}`}
          >
            <span
              className={`block h-2 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? "w-7 bg-teal-300"
                  : "w-2 bg-white/45 hover:bg-white/75"
              }`}
            />
          </button>
        ))}
      </div>
    </section>
  );
}
