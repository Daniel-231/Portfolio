import React from "react";
import Link from "next/link";
import NavLinks from "@/app/components/NavLinks";
import ThemeToggle from "@/app/components/ThemeToggle";
import { profile } from "@/app/data/profile";

// Phones: name on the first row, links and theme button on the second.
// From 640px up it is a single row.
export default function SiteHeader(): React.ReactNode {
  return (
    <header className="relative z-10 flex flex-wrap items-center justify-between gap-x-6">
      {/* min-h-11: a 44px tall tap area around the name */}
      <Link href="/" className="inline-flex items-center min-h-11 font-bold text-lg tracking-tight">
        {profile.name}
      </Link>

      <div className="flex items-center justify-between gap-2 w-full sm:w-auto">
        <NavLinks />
        <ThemeToggle />
      </div>
    </header>
  );
}
