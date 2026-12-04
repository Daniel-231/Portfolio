import React from "react";
import Link from "next/link";
import Logo from "@/app/components/Logo";
import NavLinks from "@/app/components/NavLinks";
import ThemeToggle from "@/app/components/ThemeToggle";
import { profile } from "@/app/data/profile";

// Phones: name on the first row, links and theme button on the second.
// From 640px up it is a single row.
export default function SiteHeader(): React.ReactNode {
  return (
    <header className="relative z-10 flex flex-wrap items-center justify-between gap-x-6">
      {/* min-h-11: a 44px tall tap area around the name */}
      <Link href="/" className="inline-flex items-center gap-2.5 min-h-11 text-lg tracking-tight">
        <Logo className="size-7.5 shrink-0" />
        {/* The name is set in Sora (loaded in layout.tsx) to sit with the logo;
            the rest of the site stays in DM Sans. Semibold (600) because that
            is the weight at which Sora's strokes are as heavy, relative to
            the letters, as the logo's. */}
        <span className="font-(family-name:--font-sora) font-semibold">{profile.name}</span>
      </Link>

      <div className="flex items-center justify-between gap-2 w-full sm:w-auto">
        <NavLinks />
        <ThemeToggle />
      </div>
    </header>
  );
}
