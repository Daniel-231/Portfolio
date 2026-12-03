import React from "react";
import type { Metadata } from "next";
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
                {experiences.map((exp, i) => (
                    <div
                        key={i}
                        className="group p-8 rounded-3xl border border-white/10 hover:border-white/30 
                                   bg-white/5 hover:bg-white/10 transition-all hover:scale-[1.02] duration-300"
                    >
                        <p className="text-xs tracking-[1px] uppercase opacity-50 mb-3">
                            {exp.period}
                        </p>
                        <h2 className="font-medium text-2xl mb-1">{exp.title}</h2>
                        <p className="text-sm opacity-60 mb-6">
                            {exp.company} • {exp.location}
                        </p>

                        <ul className="space-y-3 mb-8">
                            {exp.bullets.map((bullet, j) => (
                                <li key={j} className="text-sm opacity-75 leading-relaxed pl-4 relative before:content-['•'] before:absolute before:left-0 before:opacity-40">
                                    {bullet}
                                </li>
                            ))}
                        </ul>

                        <div className="flex flex-wrap gap-3">
                            {exp.tags.map(({ name, icon: Icon, mono }) => (
                                <div
                                    key={name}
                                    className="flex items-center gap-2 px-5 py-2.5 rounded-3xl text-sm font-medium
                                               border transition-all
                                               bg-[color-mix(in_srgb,var(--foreground)_6%,transparent)]
                                               border-[color-mix(in_srgb,var(--foreground)_18%,transparent)]
                                               hover:bg-[color-mix(in_srgb,var(--foreground)_9%,transparent)]"
                                >
                                    <Icon
                                        size="18px"
                                        {...(mono && { color: "currentColor", fill: "currentColor" })}
                                    />
                                    {name}
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </main>
    );
}