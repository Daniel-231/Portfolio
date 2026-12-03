import React from "react";
import { profile } from "@/app/data/profile";

const linkClass = "opacity-70 hover:opacity-100 transition-opacity";

export default function SiteFooter(): React.ReactNode {
  return (
    <footer
      className="relative z-10 mt-16 lg:mt-24 pt-8 flex flex-wrap items-center justify-between
                 gap-x-8 gap-y-4 text-sm border-t
                 border-[color-mix(in_srgb,var(--foreground)_12%,transparent)]"
    >
      <p className="opacity-60">
        {profile.name} · {profile.role} · {profile.location}
      </p>

      <ul className="flex flex-wrap gap-x-6 gap-y-2">
        <li>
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
