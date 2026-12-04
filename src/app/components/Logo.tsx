import React from "react";

// The "dk" logo: a lowercase d and k that share one stem.
//
// Drawn in the current text colour, so it follows the theme without any rules
// of its own. Set its size with a class, e.g. <Logo className="size-8" />.
//
// The same drawing is the browser-tab icon in app/icon.svg (a static file, so
// it cannot import this). If the shape ever changes, change it in both places.

// The drawing itself, on a 256 grid with a stroke of 32. The view box is
// cropped close to the mark. Exported for the share image
// (app/opengraph-image.tsx), which cannot use the component's CSS class.
export const LOGO_VIEW_BOX = "10.5 12 232 232";
export const LOGO_PATH =
  "M16 160A64 64 0 1 1 144 160A64 64 0 1 1 16 160Z M48 160A32 32 0 1 0 112 160A32 32 0 1 0 48 160Z " +
  "M112 32H144V224H112Z M194 96H237L173 160H130Z M130 160H173L237 224H194Z";

export default function Logo({ className }: { className?: string }): React.ReactNode {
  return (
    // aria-hidden: wherever the logo appears the name is written next to it,
    // so a screen reader would only hear it twice.
    <svg
      viewBox={LOGO_VIEW_BOX}
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d={LOGO_PATH} />
    </svg>
  );
}
