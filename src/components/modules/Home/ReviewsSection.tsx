"use client";

import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";

const sampleFeedback = [
  {
    id: 1,
    name: "Sample Persona A",
    role: "Demo Patient Flow",
    text: "Demonstrates joining a browser-based WebRTC consultation and reviewing a digital prescription inside the patient dashboard.",
    rating: 5,
    time: "Demo Example",
  },
  {
    id: 2,
    name: "Sample Persona B",
    role: "Demo AI Match Flow",
    text: "Showcases symptom input routed to the backend AI suggestion service to highlight relevant medical specialties.",
    rating: 5,
    time: "Demo Example",
  },
  {
    id: 3,
    name: "Sample Persona C",
    role: "Demo Scheduling Flow",
    text: "Illustrates browsing published doctor schedules, choosing an open time slot, and tracking appointment status updates.",
    rating: 5,
    time: "Demo Example",
  },
  {
    id: 4,
    name: "Sample Persona D",
    role: "Demo Prescription Flow",
    text: "Covers viewing clinician-issued medications, follow-up instructions, and printable prescription details in BDT.",
    rating: 5,
    time: "Demo Example",
  },
];

export default function PatientReviews() {
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <section className="py-24 bg-linear-to-b from-background via-accent/20 to-background overflow-hidden w-full">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 min-w-0">
        {/* Section Header with Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div className="space-y-4 max-w-xl">
            <Badge
              variant="outline"
              className="rounded-full px-4 py-1 text-primary border-primary/30 bg-primary/5 font-semibold uppercase tracking-wider text-[11px]"
            >
              Sample Demo Walkthrough
            </Badge>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground">
              Explore{" "}
              <span className="bg-linear-to-r from-primary to-cyan-500 bg-clip-text text-transparent">
                Patient Flows
              </span>
            </h2>
            <p className="text-muted-foreground text-base leading-relaxed">
              Placeholder scenarios illustrating the core user journeys in this
              portfolio project. These are sample descriptions, not real patient
              endorsements.
            </p>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => swiperRef.current?.slidePrev()}
              className="rounded-full h-11 w-11 border-border/70 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all cursor-pointer shadow-xs"
              aria-label="Previous review"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => swiperRef.current?.slideNext()}
              className="rounded-full h-11 w-11 border-border/70 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all cursor-pointer shadow-xs"
              aria-label="Next review"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Reviews Slider */}
        <div className="w-full min-w-0 max-w-full overflow-hidden">
          <Swiper
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            modules={[Navigation, Autoplay]}
            slidesPerView={3}
            spaceBetween={24}
            loop={true}
            autoplay={{ delay: 6000, disableOnInteraction: false }}
            speed={600}
            slidesPerGroup={1}
            breakpoints={{
              0: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="pb-4"
          >
            {sampleFeedback.map((review) => (
              <SwiperSlide key={review.id} className="h-auto">
                <Card className="h-full rounded-2xl border border-border/60 bg-card/80 backdrop-blur-md p-6 sm:p-7 flex flex-col justify-between hover:border-primary/40 hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-0 space-y-4">
                    {/* Rating Stars & Quote Icon */}
                    <div className="flex items-center justify-between">
                      <Badge variant="secondary" className="text-[10px]">
                        Sample Data
                      </Badge>
                      <Quote className="h-6 w-6 text-primary/30" />
                    </div>

                    {/* Review Text */}
                    <p className="text-sm text-foreground/90 leading-relaxed">
                      {review.text}
                    </p>
                  </CardContent>

                  {/* Patient Author Info */}
                  <div className="pt-6 mt-4 border-t border-border/40 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar className="w-10 h-10 border border-primary/20">
                        <AvatarFallback className="text-xs bg-primary/10 text-primary font-bold">
                          {review.name.slice(-1)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-bold text-sm text-foreground">
                          {review.name}
                        </p>
                        <p className="text-[11px] text-muted-foreground">
                          {review.role}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-[11px] text-muted-foreground/80 font-medium">
                      <Star className="w-3.5 h-3.5 text-primary" />
                      <span>{review.time}</span>
                    </div>
                  </div>
                </Card>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
