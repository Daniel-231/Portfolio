import React from "react";
import type { Tag } from "@/app/data/types";

// A row of technology pills (logo + name) that wraps onto more lines as needed.
// The skills list, the experience cards and the project cards all use this, so
// a pill looks the same everywhere. The pills are labels, not buttons, so they
// have no hover effect.
export default function TechTags({ tags }: { tags: Tag[] }): React.ReactNode {
  return (
    <ul className="flex flex-wrap gap-2.5">
      {tags.map(({ name, icon: Icon, mono }) => (
        <li
          key={name}
          // whitespace-nowrap: a pill never breaks its name over two lines
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border
                     text-sm font-medium whitespace-nowrap
                     bg-[color-mix(in_srgb,var(--foreground)_6%,transparent)]
                     border-[color-mix(in_srgb,var(--foreground)_18%,transparent)]"
        >
          <Icon
            size="18px"
            aria-hidden="true"
            {...(mono && { color: "currentColor", fill: "currentColor" })}
          />
          {name}
        </li>
      ))}
    </ul>
  );
}
