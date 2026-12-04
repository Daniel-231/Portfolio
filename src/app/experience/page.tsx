import React from "react";
import type { Metadata } from "next";
import TechTags from "@/app/components/TechTags";
import { experiences } from "@/app/data/experience";

export const metadata: Metadata = {
    title: "Experience",
    description:
        "Work experience — internship and freelance software engineering roles held by Daniil Klimenko.",
    alternates: { canonical: "/experience" },
};

export default function Experience(): React.ReactNode {
    return (
        <main className="flex-1 relative z-10 flex flex-col gap-8 lg:gap-12 pt-10 lg:pt-16 animate-fade-in">
            <h1
                className="font-bold leading-none"
                style={{ fontSize: "clamp(2.25rem, 5vw, 3.5rem)" }}
            >
                Experience
            </h1>

            <div className="grid grid-cols-1 gap-6">
                {experiences.map((exp) => (
                    // Plain .card without .card-link: these cards lead nowhere,
                    // so they do not react to the pointer.
                    <article key={`${exp.company}-${exp.period}`} className="card">
                        <p className="eyebrow mb-3">{exp.period}</p>
                        <h2 className="font-medium text-xl sm:text-2xl mb-1">{exp.title}</h2>
                        <p className="text-sm opacity-60 mb-6">
                            {exp.company} · {exp.location}
                        </p>

                        <ul className="space-y-3 mb-8">
                            {exp.bullets.map((bullet) => (
                                <li key={bullet} className="text-sm opacity-75 leading-relaxed pl-4 relative before:content-['•'] before:absolute before:left-0 before:opacity-40">
                                    {bullet}
                                </li>
                            ))}
                        </ul>

                        <TechTags tags={exp.tags} />
                    </article>
                ))}
            </div>
        </main>
    );
}
