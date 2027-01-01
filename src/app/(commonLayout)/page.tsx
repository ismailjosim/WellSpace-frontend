import HeroSection from "@/components/modules/Home/HeroSection";
import SpecialistsSection from "@/components/modules/Home/SpecialistSection";
import TopDoctorsSection from "@/components/modules/Home/TopDoctorsSection";
import ReviewsSection from "@/components/modules/Home/ReviewsSection";
import HowItWorksSection from "@/components/modules/Home/HowItWorksSection";
import WhyChooseSection from "@/components/modules/Home/WhyChooseSection";
import StatsCounterSection from "@/components/modules/Home/StatsCounterSection";
import EmergencyUrgentCareBanner from "@/components/modules/Home/EmergencyUrgentCareBanner";

// Revalidate home page every 5 minutes (ISR)
export const revalidate = 300;

const fetchHomeData = async (endpoint: string) => {
  const apiUrl = process.env.BACKEND_API_URL;
  if (!apiUrl) {
    throw new Error("BACKEND_API_URL is not configured");
  }

  const response = await fetch(`${apiUrl}${endpoint}`, {
    next: { revalidate },
  });
  if (!response.ok) {
    throw new Error(`Failed to load homepage data from ${endpoint}`);
  }
  return response.json();
};

export default async function HomePage() {
  // Fetch real specialties, top doctors, and reviews from backend
  const [specialtiesRes, doctorsRes, reviewsRes] = await Promise.all([
    fetchHomeData("/specialties").catch(() => ({ data: [] })),
    fetchHomeData("/doctor?limit=6&sortBy=averageRating&orderBy=desc").catch(
      () => ({ data: [] }),
    ),
    fetchHomeData("/review?limit=6").catch(() => ({ data: [] })),
  ]);

  const specialties = Array.isArray(specialtiesRes?.data)
    ? specialtiesRes.data
    : [];
  const doctors = Array.isArray(doctorsRes?.data) ? doctorsRes.data : [];
  const reviews = Array.isArray(reviewsRes?.data) ? reviewsRes.data : [];
  const totalSpecialties =
    typeof specialtiesRes?.meta?.total === "number"
      ? specialtiesRes.meta.total
      : specialties.length;
  const totalDoctors =
    typeof doctorsRes?.meta?.total === "number"
      ? doctorsRes.meta.total
      : doctors.length;

  return (
    <div className="space-y-0">
      <HeroSection />
      <SpecialistsSection specialties={specialties} />
      <HowItWorksSection />
      <TopDoctorsSection doctors={doctors} totalDoctors={totalDoctors} />
      <StatsCounterSection
        doctorCount={totalDoctors}
        specialtyCount={totalSpecialties}
      />
      <WhyChooseSection />
      <EmergencyUrgentCareBanner />
      <ReviewsSection reviews={reviews} />
    </div>
  );
}
