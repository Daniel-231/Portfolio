"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CvButton } from "@/app/components/CvDialog";

const links = [
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
];

const itemClass =
  "block px-3 py-2 rounded-md text-sm font-medium tracking-wide transition-opacity hover:opacity-100";

export default function NavLinks(): React.ReactNode {
  const pathname = usePathname();

  return (
    <nav aria-label="Main">
      {/* -ml-3 lines the first label up with the name above it on phones */}
      <ul className="flex items-center gap-1 -ml-3 sm:ml-0">
        {links.map(({ href, label }) => {
          const current = pathname === href;
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={current ? "page" : undefined}
                className={`${itemClass} ${
                  current ? "underline underline-offset-8 decoration-2" : "opacity-60"
                }`}
              >
                {label}
              </Link>
            </li>
          );
        })}
        <li>
          <CvButton className={`${itemClass} opacity-60 cursor-pointer`}>CV</CvButton>
        </li>
      </ul>
    </nav>
  );
}
