import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const readSrc = (relPath: string) =>
  fs.readFileSync(path.join(process.cwd(), relPath), "utf8");

describe("Phase 2: Honest claims, real stats & demo previews (TDD)", () => {
  const publicFiles = [
    "src/components/modules/Home/HeroSection.tsx",
    "src/components/modules/Home/SpecialistSection.tsx",
    "src/components/modules/Home/TopDoctorsSection.tsx",
    "src/components/modules/Home/StatsCounterSection.tsx",
    "src/components/modules/Home/WhyChooseSection.tsx",
    "src/components/modules/Home/HowItWorksSection.tsx",
    "src/components/modules/Home/EmergencyUrgentCareBanner.tsx",
    "src/components/modules/Home/ReviewsSection.tsx",
    "src/components/shared/PublicFooter.tsx",
    "src/app/(commonLayout)/about/page.tsx",
    "src/app/(commonLayout)/contact/page.tsx",
    "src/app/(commonLayout)/faq/page.tsx",
    "src/app/(commonLayout)/disclaimer/page.tsx",
    "src/app/(commonLayout)/patient-rights/page.tsx",
    "src/app/(commonLayout)/privacy/page.tsx",
    "src/app/(commonLayout)/refund-policy/page.tsx",
    "src/app/(commonLayout)/terms/page.tsx",
    "src/components/modules/Consultation/LiveConsultationRoom.tsx",
  ];

  const forbiddenClaims = [
    /HIPAA/i,
    /GDPR/i,
    /AES-256/i,
    /\bKMS\b/,
    /99\.98%/,
    /99\.9%/,
    /120k\+/i,
    /50K\+/i,
    /1,000\+/,
    /25,000\+/,
    /98\.4%/,
    /98\.7%/,
    /SSLCommerz/i,
    /bKash/i,
    /Nagad/i,
    /Apple Pay/i,
    /i\.pravatar\.cc/i,
    /Verified Patient/i,
    /Zero diagnostic data stored/i,
    /end-to-end encrypted/i,
    /board-certified/i,
    /upload or review documents/i,
  ];

  it("removes unsupported compliance, encryption, uptime, stat, and payment claims", () => {
    const violations: string[] = [];

    for (const file of publicFiles) {
      const content = readSrc(file);
      for (const pattern of forbiddenClaims) {
        if (pattern.test(content)) {
          violations.push(`${file} matched ${pattern}`);
        }
      }
    }

    assert.deepEqual(
      violations,
      [],
      `Found unsupported claims:\n${violations.join("\n")}`,
    );
  });

  it("removes hardcoded doctor/specialty fallbacks and synthetic review counts", () => {
    const topDoctorsSrc = readSrc(
      "src/components/modules/Home/TopDoctorsSection.tsx",
    );
    const specialistSrc = readSrc(
      "src/components/modules/Home/SpecialistSection.tsx",
    );
    const statsSrc = readSrc(
      "src/components/modules/Home/StatsCounterSection.tsx",
    );
    const aboutSrc = readSrc("src/app/(commonLayout)/about/page.tsx");

    assert.equal(topDoctorsSrc.includes("defaultTopDoctors"), false);
    assert.equal(topDoctorsSrc.includes("85 + idx * 15"), false);
    assert.equal(topDoctorsSrc.includes("500+"), false);
    assert.equal(specialistSrc.includes("defaultSpecialties"), false);
    assert.equal(statsSrc.includes("500+"), false);
    assert.equal(statsSrc.includes("45+"), false);
    assert.equal(aboutSrc.includes("500+"), false);
    assert.equal(aboutSrc.includes("35+"), false);
  });

  it("PublicFooter has no empty '#' social links and no Demo/Sample labels", () => {
    const footerSrc = readSrc("src/components/shared/PublicFooter.tsx");
    assert.equal(/href:\s*["']#["']/.test(footerSrc), false);
    assert.equal(/Demo Project/i.test(footerSrc), false);
    assert.equal(/Sample Data/i.test(footerSrc), false);
  });

  it("HeroSection CTAs link to distinct destinations", () => {
    const heroSrc = readSrc("src/components/modules/Home/HeroSection.tsx");
    const ctaLinks = [...heroSrc.matchAll(/<Link href="([^"]+)" className="w-full sm:w-auto">/g)].map(
      (m) => m[1],
    );
    assert.ok(ctaLinks.length >= 2, `Expected at least 2 hero CTAs, got ${ctaLinks.length}`);
    assert.notEqual(
      ctaLinks[0],
      ctaLinks[1],
      `Hero primary and secondary CTAs must not share the same destination (${ctaLinks[0]})`,
    );
  });

  it("HomePage passes real API counts and reviews to homepage sections", () => {
    const homeSrc = readSrc("src/app/(commonLayout)/page.tsx");
    assert.match(homeSrc, /StatsCounterSection\s+[^>]*doctorCount=/);
    assert.match(homeSrc, /StatsCounterSection\s+[^>]*specialtyCount=/);
    assert.match(homeSrc, /TopDoctorsSection\s+[^>]*totalDoctors=/);
    assert.match(homeSrc, /ReviewsSection\s+[^>]*reviews=/);
  });

  it("Contact, Disclaimer, Refund, and Emergency banner drop unverified 24/7 staffing claims", () => {
    const contactSrc = readSrc("src/app/(commonLayout)/contact/page.tsx");
    const disclaimerSrc = readSrc("src/app/(commonLayout)/disclaimer/page.tsx");
    const refundSrc = readSrc("src/app/(commonLayout)/refund-policy/page.tsx");
    const emergencySrc = readSrc(
      "src/components/modules/Home/EmergencyUrgentCareBanner.tsx",
    );

    assert.equal(contactSrc.includes("24/7"), false);
    assert.equal(contactSrc.includes("<main"), false, "ContactPage must not nest <main> inside CommonLayout");
    assert.equal(disclaimerSrc.includes("24/7"), false);
    assert.equal(refundSrc.includes("24/7"), false);
    assert.equal(emergencySrc.includes("24/7"), false);
  });

  it("Planned pages have no fake counts, dead buttons, or Demo labels", () => {
    const diagnosticsSrc = readSrc("src/app/(commonLayout)/diagnostics/page.tsx");
    const ngosSrc = readSrc("src/app/(commonLayout)/ngos/page.tsx");
    const healthPlansSrc = readSrc("src/app/(commonLayout)/health-plans/page.tsx");

    assert.equal(/\b\d+\+\s+tests\b/i.test(diagnosticsSrc), false);
    assert.equal(/\bDemo\b/i.test(diagnosticsSrc), false);

    assert.equal(/\b\d+\+\s+(NGOs|organizations|institutions)\b/i.test(ngosSrc), false);
    assert.equal(/\bDemo\b/i.test(ngosSrc), false);
    assert.match(ngosSrc, /href="\/contact"/);

    assert.equal(/\bDemo\b/i.test(healthPlansSrc), false);
  });
});
