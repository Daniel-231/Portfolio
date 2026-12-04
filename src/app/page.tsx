import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/app/components/Hero";
import EmailText from "@/app/components/EmailText";
import TechTags from "@/app/components/TechTags";
import { profile } from "@/app/data/profile";
import { experiences } from "@/app/data/experience";
import { skills } from "@/app/data/skills";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

// One of the cards at the bottom of the home page. The whole card is a link.
function SummaryCard({
  href,
  label,
  title,
  meta,
  className = "",
  children,
}: {
  href: string;
  label: string;
  title: string;
  meta: string;
  className?: string;
  children: React.ReactNode;
}): React.ReactNode {
  return (
    <Link href={href} className={`card card-link ${className}`}>
      <p className="eyebrow mb-3">{label}</p>
      <h2 className="font-medium text-xl mb-1">{title}</h2>
      <p className="text-sm opacity-60 mb-5">{meta}</p>
      <p className="text-sm opacity-75 leading-relaxed">{children}</p>
    </Link>
  );
}

export default function Home(): React.ReactNode {
  return (
    <main className="flex-1 relative z-10">
      <Hero />

      <div className="flex flex-col gap-20 lg:gap-24 py-6 lg:py-12 animate-fade-in">
        {/* SKILLS SECTION */}
        <section>
          <h2 className="eyebrow mb-8">My skills</h2>

          {/* One row per category: its name on the left, its pills flowing on
              the right. Below 640px the name sits above its pills instead. */}
          <dl className="grid grid-cols-1 sm:grid-cols-[7rem_1fr] gap-x-8 sm:gap-y-7">
            {Object.entries(skills).map(([category, items]) => (
              <React.Fragment key={category}>
                {/* sm:pt-3 lines the name up with the text inside the pills */}
                <dt className="eyebrow mb-3 sm:mb-0 sm:pt-3">{category}</dt>
                <dd className="mb-8 last:mb-0 sm:mb-0">
                  <TechTags tags={items} />
                </dd>
              </React.Fragment>
            ))}
          </dl>
        </section>

        {/* BOTTOM CARDS: one per role, then the contact card.
            Phones: one column. 640px to 1023px: two columns with the contact
            card across both. From 1024px: three columns. */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Text comes from data/experience.ts, the same source as the
              Experience page and the CV */}
          {experiences.map((exp) => (
            <SummaryCard
              key={`${exp.company}-${exp.period}`}
              href="/experience"
              label={exp.kind}
              title={exp.company}
              meta={exp.period}
            >
              {exp.summary}
            </SummaryCard>
          ))}

          <SummaryCard
            href={`mailto:${profile.email}`}
            label="Contact"
            title="Open to opportunities"
            meta={`${profile.location} · Remote`}
            className="sm:col-span-2 lg:col-span-1"
          >
            {/* See EmailText for why the address needs help wrapping */}
            <span className="[overflow-wrap:anywhere]">
              <EmailText email={profile.email} />
            </span>
          </SummaryCard>
        </section>
      </div>
    </main>
  );
}
