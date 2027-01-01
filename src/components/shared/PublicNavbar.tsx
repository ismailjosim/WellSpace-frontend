import { getCookie } from "@/services/auth/tokenHandlers";
import { Menu, Sparkles } from "lucide-react";
import Link from "next/link";
import { Button } from "../ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "../ui/sheet";
import UserLogout from "./UserLogout";
import { ThemeToggle } from "../theme-toggle";
import { BrandLogo } from "./BrandLogo";
import { PublicNavLinks } from "./PublicNavLinks";

const PublicNavbar = async () => {
  const navItems = [
    { href: "/", label: "Home" },
    { href: "/consultation", label: "Consultation" },
    { href: "/health-plans", label: "Health Plans" },
    { href: "/medicine", label: "Medicine" },
    { href: "/diagnostics", label: "Diagnostics" },
    { href: "/ngos", label: "NGOs" },
  ];

  const accessToken = await getCookie("accessToken");

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60 transition-all">
      <div className="w-full max-w-7xl mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
        {/* Brand Logo */}
        <BrandLogo href="/" textSize="lg" subtitle="Clinical Care" />

        {/* Desktop Nav Items */}
        <nav className="hidden md:flex items-center space-x-1 text-sm font-medium">
          <PublicNavLinks
            items={navItems}
            isAuthenticated={Boolean(accessToken)}
            variant="desktop"
          />
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex items-center space-x-2.5">
          <ThemeToggle />
          {accessToken ? (
            <UserLogout />
          ) : (
            <Link href="/login">
              <Button className="rounded-full px-5 font-medium shadow-sm hover:shadow-md transition-all">
                <Sparkles className="h-4 w-4 mr-1 text-primary-foreground/80" />
                Sign In
              </Button>
            </Link>
          )}
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden flex items-center space-x-2">
          <ThemeToggle />
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-xl">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[300px] sm:w-[380px] p-6 bg-background text-foreground border-l border-border shadow-2xl"
            >
              <SheetTitle className="text-lg font-bold">
                <BrandLogo href="/" textSize="md" />
              </SheetTitle>
              <nav className="flex flex-col space-y-2 mt-8">
                <PublicNavLinks
                  items={navItems}
                  isAuthenticated={Boolean(accessToken)}
                  variant="mobile"
                />
                <div className="border-t border-border/60 pt-4 mt-4">
                  {accessToken ? (
                    <UserLogout />
                  ) : (
                    <Link href="/login" className="block w-full">
                      <Button className="w-full rounded-xl py-5">
                        Sign In / Register
                      </Button>
                    </Link>
                  )}
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default PublicNavbar;
