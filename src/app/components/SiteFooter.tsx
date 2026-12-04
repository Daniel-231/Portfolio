import React from "react";
import { profile } from "@/app/data/profile";

// min-h-11 gives each link a 44px tall tap area, the smallest size that is
// comfortable to tap, without making the text itself bigger.
const linkClass =
  "inline-flex items-center min-h-11 opacity-70 hover:opacity-100 focus-visible:opacity-100 transition-opacity";

// Phones: the name line, then the email on its own row, then the two profile
// links. From 640px up everything sits on one row, name left and links right.
export default function SiteFooter(): React.ReactNode {
  return (
    <footer
      className="relative z-10 mt-16 lg:mt-24 pt-8 flex flex-col gap-y-2 text-sm border-t
                 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-x-8
                 border-[color-mix(in_srgb,var(--foreground)_12%,transparent)]"
    >
      {/* text-balance: if the line has to wrap, split it evenly instead of
          leaving one word alone on the second line */}
      <p className="opacity-60 text-balance">
        {profile.name} · {profile.role} · {profile.location}
      </p>

      <ul className="flex flex-wrap items-center gap-x-6">
        <li className="w-full sm:w-auto">
          <a href={`mailto:${profile.email}`} className={linkClass}>
            {profile.email}
          </a>
        </li>
        <li>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>
            LinkedIn ↗
          </a>
        </li>
        <li>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
            GitHub ↗
          </a>
        </li>
      </ul>
    </footer>
  );
}
