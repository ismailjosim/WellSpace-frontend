"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export interface PublicNavItem {
  href: string;
  label: string;
}

interface PublicNavLinksProps {
  items: PublicNavItem[];
  isAuthenticated: boolean;
  variant: "desktop" | "mobile";
}

const isRouteActive = (pathname: string, href: string) =>
  href === "/"
    ? pathname === "/"
    : pathname === href || pathname.startsWith(`${href}/`);

export function PublicNavLinks({
  items,
  isAuthenticated,
  variant,
}: PublicNavLinksProps) {
  const pathname = usePathname() || "/";

  const allItems = isAuthenticated
    ? [
        ...items,
        {
          href: "/dashboard",
          label: variant === "mobile" ? "Go to Dashboard" : "Dashboard",
        },
      ]
    : items;

  return (
    <>
      {allItems.map((link) => {
        const active = isRouteActive(pathname, link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              variant === "desktop"
                ? "px-3 py-1.5 rounded-full transition-all duration-200"
                : "flex items-center px-4 py-2.5 rounded-xl text-base font-medium transition-all",
              active
                ? "bg-primary/12 text-primary font-semibold"
                : variant === "desktop"
                  ? "text-muted-foreground hover:text-foreground hover:bg-accent/60"
                  : "text-foreground hover:bg-accent/60 hover:text-primary",
            )}
          >
            {link.label}
          </Link>
        );
      })}
    </>
  );
}
