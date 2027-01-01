import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const readSrc = (relPath: string) =>
  fs.readFileSync(path.join(process.cwd(), relPath), "utf8");

describe("Phase 3: Public Redesign, Contrast, GSAP Reduced Motion & A11y (TDD)", () => {
  it("PublicNavbar mobile drawer uses opaque bg-background instead of translucent glass-panel", () => {
    const navSrc = readSrc("src/components/shared/PublicNavbar.tsx");
    assert.equal(navSrc.includes("glass-panel"), false);
    assert.match(navSrc, /SheetContent[\s\S]*bg-background/);
  });

  it("StatsCounterSection adapts to light and dark themes with high-contrast tokens", () => {
    const statsSrc = readSrc(
      "src/components/modules/Home/StatsCounterSection.tsx",
    );
    assert.equal(statsSrc.includes("bg-primary text-primary-foreground"), false);
    assert.match(statsSrc, /dark:/);
    assert.match(statsSrc, /bg-card/);
  });

  it("InteractiveAmbientBackground reacts to pointer movement with GSAP and respects prefers-reduced-motion", () => {
    const bgSrc = readSrc(
      "src/components/shared/InteractiveAmbientBackground.tsx",
    );
    const layoutSrc = readSrc("src/app/(commonLayout)/layout.tsx");
    assert.match(bgSrc, /pointermove/);
    assert.match(bgSrc, /prefers-reduced-motion/);
    assert.match(bgSrc, /gsap/);
    assert.match(layoutSrc, /InteractiveAmbientBackground/);
  });

  it("globals.css includes prefers-reduced-motion safeguard", () => {
    const cssSrc = readSrc("src/app/globals.css");
    assert.match(cssSrc, /prefers-reduced-motion:\s*reduce/);
  });

  it("HeroSection uses GSAP useGSAP with gsap.matchMedia for prefers-reduced-motion and labels symptom input", () => {
    const heroSrc = readSrc("src/components/modules/Home/HeroSection.tsx");
    assert.match(heroSrc, /useGSAP/);
    assert.match(heroSrc, /gsap\.matchMedia/);
    assert.match(heroSrc, /prefers-reduced-motion:\s*reduce/);
    assert.match(heroSrc, /htmlFor="hero-symptoms"/);
    assert.match(heroSrc, /id="hero-symptoms"/);
  });

  it("LoginPage and RegisterPage render an accessible h1 heading", () => {
    const loginSrc = readSrc("src/app/(commonLayout)/(auth)/login/page.tsx");
    const registerSrc = readSrc(
      "src/app/(commonLayout)/(auth)/register/page.tsx",
    );
    assert.match(loginSrc, /<h1[\s>]/);
    assert.match(registerSrc, /<h1[\s>]/);
  });

  it("SpecialistSection ensures dark-mode visibility for external specialty icon images", () => {
    const specSrc = readSrc(
      "src/components/modules/Home/SpecialistSection.tsx",
    );
    assert.match(specSrc, /dark:bg-white\/90|dark:invert/);
  });

  it("Homepage sections avoid generic ALL-CAPS eyebrow badges", () => {
    const files = [
      "src/components/modules/Home/SpecialistSection.tsx",
      "src/components/modules/Home/TopDoctorsSection.tsx",
      "src/components/modules/Home/HowItWorksSection.tsx",
      "src/components/modules/Home/WhyChooseSection.tsx",
      "src/components/modules/Home/ReviewsSection.tsx",
    ];
    for (const file of files) {
      const content = readSrc(file);
      assert.equal(
        content.includes("uppercase tracking-wider"),
        false,
        `${file} should not use generic ALL-CAPS eyebrow badges`,
      );
    }
  });

  it("Dashboard renders a single sidebar toggle button (no duplicate PanelLeft buttons)", () => {
    const sidebarSrc = readSrc(
      "src/components/modules/Dashboard/DashboardSidebarContent.tsx",
    );
    const navbarSrc = readSrc(
      "src/components/modules/Dashboard/DashboardNavbarContent.tsx",
    );
    assert.equal(sidebarSrc.includes("PanelLeftClose"), false);
    assert.equal(sidebarSrc.includes("PanelLeftOpen"), false);
    assert.match(navbarSrc, /Toggle Sidebar/);
  });

  it("NotificationDropdown bell, Dashboard mobile menu button, and ShopOverview CTA have accessible labels and contrast", () => {
    const bellSrc = readSrc(
      "src/components/modules/Dashboard/NotificationDropdown.tsx",
    );
    const dashNavSrc = readSrc(
      "src/components/modules/Dashboard/DashboardNavbarContent.tsx",
    );
    const shopSrc = readSrc(
      "src/components/modules/Medicine/ShopOverview.tsx",
    );
    assert.match(bellSrc, /aria-label=/);
    assert.match(dashNavSrc, /Toggle mobile menu/);
    assert.match(shopSrc, /bg-emerald-800[^"]*text-white/);
  });

  it("Homepage card sections use 1-col mobile, 2-col tablet, and 3-col desktop grids", () => {
    const gridFiles = [
      "src/components/modules/Home/SpecialistSection.tsx",
      "src/components/modules/Home/TopDoctorsSection.tsx",
      "src/components/modules/Home/HowItWorksSection.tsx",
      "src/components/modules/Home/WhyChooseSection.tsx",
    ];
    for (const file of gridFiles) {
      const content = readSrc(file);
      assert.match(
        content,
        /grid-cols-1 md:grid-cols-2 lg:grid-cols-3/,
        `${file} must use grid-cols-1 md:grid-cols-2 lg:grid-cols-3`,
      );
    }
  });

  it("PublicNavbar uses usePathname-based PublicNavLinks for accurate active route highlighting", () => {
    const navSrc = readSrc("src/components/shared/PublicNavbar.tsx");
    const navLinksSrc = readSrc("src/components/shared/PublicNavLinks.tsx");
    assert.match(navSrc, /PublicNavLinks/);
    assert.equal(
      navSrc.includes('href="/dashboard"\n              className="px-3 py-1.5 rounded-full text-primary'),
      false,
    );
    assert.match(navLinksSrc, /usePathname/);
    assert.match(navLinksSrc, /aria-current/);
  });
});
