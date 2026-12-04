import React from "react";
import { profile } from "@/app/data/profile";
import { skills } from "@/app/data/skills";

// Facts about the site and its owner in a format search engines read directly
// (JSON-LD, using the schema.org vocabulary). Nothing here is visible on the
// page. It helps Google with two things:
//   - "WebSite": the site name shown above a search result. Without it Google
//     falls back to the bare domain.
//   - "Person": who the site is about, and which other profiles are the same
//     person.
//
// Everything comes from the data files, so it cannot drift from the pages.
// The email address is left out on purpose: it is on the page for people, and
// does not need to be handed to scrapers in machine-readable form.
//
// Check the result with https://validator.schema.org or Google's Rich Results Test.
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${profile.website}/#website`,
      url: profile.website,
      name: profile.name,
      description: `${profile.role} portfolio: projects, experience and contact.`,
      inLanguage: "en",
      publisher: { "@id": `${profile.website}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${profile.website}/#person`,
      name: profile.name,
      url: profile.website,
      jobTitle: profile.role,
      description: profile.summary,
      image: `${profile.website}/opengraph-image`,
      homeLocation: { "@type": "Place", name: profile.location },
      // Other profiles that belong to the same person
      sameAs: [profile.linkedin, profile.github],
      // Every skill listed on the home page
      knowsAbout: Object.values(skills).flatMap((group) =>
        group.map((skill) => skill.name),
      ),
    },
  ],
};

export default function StructuredData(): React.ReactNode {
  return (
    <script
      type="application/ld+json"
      // Escaping "<" keeps any text in the data from closing the script tag early
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
      }}
    />
  );
}
