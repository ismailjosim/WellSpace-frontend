import React from "react";
import PublicNavbar from "@/components/shared/PublicNavbar";
import PublicFooter from "@/components/shared/PublicFooter";
import InteractiveAmbientBackground from "@/components/shared/InteractiveAmbientBackground";

const CommonLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="relative min-h-screen">
      <InteractiveAmbientBackground />
      <PublicNavbar />
      <main className="relative min-h-screen">{children}</main>
      <PublicFooter />
    </div>
  );
};

export default CommonLayout;
