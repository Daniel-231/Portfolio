import React from "react";
import EmailText from "@/app/components/EmailText";
import { profile } from "@/app/data/profile";
import { experiences } from "@/app/data/experience";
import { projects } from "@/app/data/projects";
import { skills } from "@/app/data/skills";

const stripProtocol = (url: string) => url.replace(/^https?:\/\//, "");

const contacts: { label: React.ReactNode; href: string }[] = [
  { label: <EmailText email={profile.email} />, href: `mailto:${profile.email}` },
  { label: stripProtocol(profile.linkedin), href: profile.linkedin },
  { label: stripProtocol(profile.github), href: profile.github },
  { label: stripProtocol(profile.website), href: profile.website },
];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h3
        className="text-xs font-medium tracking-[2px] uppercase pb-3 mb-5 border-b
                   text-[color-mix(in_srgb,var(--foreground)_60%,transparent)]
                   border-[color-mix(in_srgb,var(--foreground)_12%,transparent)]"
      >
        {title}
      </h3>
      {children}
    </section>
  );
}

// The CV shown in the pop-up. Built from the same data as the pages, so the
// two cannot drift apart.
export default function CvContent(): React.ReactNode {
  return (
    <article className="text-sm leading-relaxed">
      <header>
        <h2 id="cv-title" className="font-bold leading-none text-4xl sm:text-5xl">
          {profile.name}
        </h2>
        <p className="mt-3 text-base opacity-70">
          {profile.role} · {profile.location}
        </p>
        <ul className="mt-4 flex flex-wrap gap-x-6">
          {contacts.map((contact) => (
            <li key={contact.href}>
              <a
                href={contact.href}
                {...(contact.href.startsWith("mailto:")
                  ? {}
                  : { target: "_blank", rel: "noopener noreferrer" })}
                // py-1.5 makes the link taller than its text, so it is easier to tap
                className="inline-block py-1.5 [overflow-wrap:anywhere] underline underline-offset-4 opacity-80 hover:opacity-100
                           decoration-[color-mix(in_srgb,var(--foreground)_30%,transparent)]
                           hover:decoration-[var(--accent)] transition-all"
              >
                {contact.label}
              </a>
            </li>
          ))}
        </ul>
      </header>

      <Section title="Summary">
        <p className="opacity-80 max-w-2xl">{profile.summary}</p>
      </Section>

      <Section title="Experience">
        <div className="space-y-8">
          {experiences.map((exp) => (
            <div key={`${exp.company}-${exp.period}`}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h4 className="font-medium text-lg">{exp.title}</h4>
                <p className="eyebrow">{exp.period}</p>
              </div>
              <p className="opacity-60">
                {exp.company} · {exp.location}
              </p>
              <ul className="mt-3 space-y-1.5 list-disc pl-5 opacity-80 marker:text-[var(--accent)]">
                {exp.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
              <p className="mt-3 text-xs opacity-60">
                {exp.tags.map((tag) => tag.name).join(" · ")}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Projects">
        <div className="space-y-6">
          {projects.map((project) => (
            <div key={project.title}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h4 className="font-medium text-lg">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[var(--accent)] transition-colors"
                  >
                    {project.title} ↗
                  </a>
                </h4>
                <p className="eyebrow">{project.period}</p>
              </div>
              <p className="mt-1 opacity-80">{project.description}</p>
              <p className="mt-2 text-xs opacity-60">
                {project.tags.map((tag) => tag.name).join(" · ")}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Skills">
        <dl className="grid grid-cols-1 sm:grid-cols-[8rem_1fr] gap-x-6 gap-y-3">
          {Object.entries(skills).map(([category, items]) => (
            <React.Fragment key={category}>
              <dt className="eyebrow sm:pt-0.5">
                {category}
              </dt>
              <dd className="opacity-80">{items.map((item) => item.name).join(", ")}</dd>
            </React.Fragment>
          ))}
        </dl>
      </Section>
    </article>
  );
}
