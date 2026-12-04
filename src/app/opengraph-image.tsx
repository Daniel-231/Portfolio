import { ImageResponse } from "next/og";
import { BOX, clusters, ringPath } from "@/app/components/ContourBackground";
import { LOGO_PATH, LOGO_VIEW_BOX } from "@/app/components/Logo";
import { profile } from "@/app/data/profile";

// The picture shown when a link to the site is shared (LinkedIn, Slack,
// WhatsApp, X...). It is the site's dark theme in one frame: flat background,
// contour lines in the top-right corner, the logo, then the name.
//
// Rendered once at build time. Only inline styles work here, not Tailwind
// classes or CSS variables, so the dark theme's colours are repeated below.

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${profile.name} — ${profile.role}`;

// Same values as the dark theme in globals.css
const BACKGROUND = "#0a0a0a";
const FOREGROUND = "#ededed";
// Stronger than the site's 7.5%: share previews are shown small and compressed
const CONTOUR = "rgba(255, 255, 255, 0.13)";

// The lines of the top-right cluster, exactly as the page background draws them
const topRight = clusters.find((cluster) => cluster.corner === "top-right")!;
const rings = Array.from({ length: topRight.ringCount }, (_, ring) =>
  ringPath(topRight, ring),
);

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: BACKGROUND,
          color: FOREGROUND,
          fontFamily: "sans-serif",
        }}
      >
        {/* Contour lines, pinned to the top-right corner behind the text */}
        <svg
          viewBox={`0 0 ${BOX} ${BOX}`}
          width={760}
          height={760}
          style={{ position: "absolute", top: 0, right: 0 }}
        >
          {rings.map((d) => (
            <path key={d} d={d} fill="none" stroke={CONTOUR} strokeWidth={2} />
          ))}
        </svg>

        <svg viewBox={LOGO_VIEW_BOX} width={88} height={88}>
          <path d={LOGO_PATH} fill={FOREGROUND} />
        </svg>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 26,
              letterSpacing: 6,
              textTransform: "uppercase",
              opacity: 0.6,
              marginBottom: 24,
            }}
          >
            {profile.role} · {profile.location}
          </div>
          <div
            style={{
              display: "flex",
              // No fontWeight: the built-in font has one weight only
              fontSize: 112,
              lineHeight: 1.05,
              letterSpacing: -3,
            }}
          >
            {profile.name}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 32,
              opacity: 0.7,
              marginTop: 28,
              // Wide enough to keep the line from wrapping
              maxWidth: 1040,
            }}
          >
            Full-stack web apps end-to-end — React, Next.js, Python, AWS.
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
