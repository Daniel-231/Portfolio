import type { MetadataRoute } from "next";

// Used when the site is installed to a phone's home screen or as a desktop app.
// Browser-tab icons are separate files next to this one (favicon.ico, icon.svg,
// apple-icon.png); Next.js adds their <link> tags by itself.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Daniil Klimenko — Portfolio",
    short_name: "D. Klimenko",
    description:
      "Full-stack developer portfolio — projects, experience, and contact.",
    start_url: "/",
    display: "standalone",
    background_color: "#0a0a0a",
    theme_color: "#0a0a0a",
    // The image files are in /public. All show the white "dk" logo on the
    // site's dark background.
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      // "maskable": the logo sits in the middle with room to spare, so Android
      // can crop the icon to a circle or squircle without cutting into it.
      {
        src: "/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
