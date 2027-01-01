"use client";

import { useRef } from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import { formatDateTime } from "@/lib/formatters.ts";

export interface PublicReviewItem {
  id: string;
  rating: number;
  comment: string;
  createdAt?: string;
  patient?: {
    name?: string | null;
    profilePhoto?: string | null;
  } | null;
  doctor?: {
    id?: string;
    name?: string | null;
    designation?: string | null;
  } | null;
}

interface PatientReviewsProps {
  reviews?: PublicReviewItem[];
}

export default function PatientReviews({ reviews = [] }: PatientReviewsProps) {
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <section className="py-24 bg-muted/60 dark:bg-slate-900/45 border-t border-border/60 overflow-hidden w-full">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 min-w-0">
        {/* Section Header with Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div className="space-y-3 max-w-xl">
            <Badge
              variant="outline"
              className="rounded-full px-3.5 py-1 text-primary border-primary/30 bg-primary/5 font-medium text-xs"
            >
              Patient Feedback
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
              Recent Patient Reviews
            </h2>
            <p className="text-muted-foreground text-base leading-relaxed">
              Feedback submitted by patients after completed consultations. Have
              questions?{" "}
              <Link
                href="/faq"
                className="font-semibold text-primary hover:underline"
              >
                Read the FAQ
              </Link>
              .
            </p>
          </div>

          {reviews.length > 1 && (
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
          )}
        </div>

        {reviews.length === 0 ? (
          <Card className="rounded-2xl border border-dashed border-border/70 bg-card/70 p-10 text-center">
            <CardContent className="p-0 space-y-3">
              <p className="text-base font-semibold text-foreground">
                No patient reviews have been published yet
              </p>
              <p className="text-sm text-muted-foreground">
                Completed consultations can be reviewed directly from the
                patient appointments dashboard.
              </p>
              <div className="pt-2">
                <Button asChild variant="outline" className="rounded-full">
                  <Link href="/consultation">Find a Specialist</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="w-full min-w-0 max-w-full overflow-hidden">
            <Swiper
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
              }}
              modules={[Navigation, Autoplay]}
              slidesPerView={3}
              spaceBetween={24}
              loop={reviews.length > 3}
              autoplay={
                reviews.length > 1
                  ? { delay: 6000, disableOnInteraction: false }
                  : false
              }
              speed={600}
              slidesPerGroup={1}
              breakpoints={{
                0: { slidesPerView: 1 },
                768: { slidesPerView: 2 },
                1024: { slidesPerView: 3 },
              }}
              className="pb-4"
            >
              {reviews.map((review) => {
                const patientName = review.patient?.name || "Patient";
                const doctorName = review.doctor?.name
                  ? review.doctor.name.startsWith("Dr.")
                    ? review.doctor.name
                    : `Dr. ${review.doctor.name}`
                  : null;
                const initials = patientName
                  .split(" ")
                  .filter(Boolean)
                  .map((n) => n[0])
                  .slice(0, 2)
                  .join("")
                  .toUpperCase();

                return (
                  <SwiperSlide key={review.id} className="h-auto">
                    <Card className="h-full rounded-2xl border border-border/60 bg-card/90 backdrop-blur-md p-6 sm:p-7 flex flex-col justify-between hover:border-primary/40 hover:shadow-lg transition-all duration-300">
                      <CardContent className="p-0 space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="flex text-amber-400 gap-0.5">
                            {Array.from({ length: 5 }).map((_, idx) => (
                              <Star
                                key={idx}
                                className={`w-4 h-4 ${
                                  idx < Math.round(review.rating || 0)
                                    ? "fill-amber-400 text-amber-400"
                                    : "text-muted-foreground/30"
                                }`}
                              />
                            ))}
                          </div>
                          <Quote className="h-6 w-6 text-primary/30" />
                        </div>

                        <p className="text-sm text-foreground/90 leading-relaxed">
                          {review.comment}
                        </p>
                      </CardContent>

                      <div className="pt-6 mt-4 border-t border-border/40 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <Avatar className="w-10 h-10 border border-primary/20 shrink-0">
                            {review.patient?.profilePhoto && (
                              <AvatarImage
                                src={review.patient.profilePhoto}
                                alt={patientName}
                              />
                            )}
                            <AvatarFallback className="text-xs bg-primary/10 text-primary font-bold">
                              {initials || "PT"}
                            </AvatarFallback>
                          </Avatar>
                          <div className="min-w-0">
                            <p className="font-bold text-sm text-foreground truncate">
                              {patientName}
                            </p>
                            {doctorName && (
                              <p className="text-[11px] text-muted-foreground truncate">
                                Consulted {doctorName}
                              </p>
                            )}
                          </div>
                        </div>
                        {review.createdAt && (
                          <span className="text-[11px] text-muted-foreground/80 font-medium shrink-0">
                            {formatDateTime(review.createdAt).split(",")[0]}
                          </span>
                        )}
                      </div>
                    </Card>
                  </SwiperSlide>
                );
              })}
            </Swiper>
          </div>
        )}
      </div>
    </section>
  );
}
