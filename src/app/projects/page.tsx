import React from "react";
import type { Metadata } from "next";
import { projects } from "@/app/data/projects";

export const metadata: Metadata = {
    title: "Projects",
    description:
        "Personal projects by Daniil Klimenko — full-stack apps built with React, Next.js, Flask, and more.",
    alternates: { canonical: "/projects" },
};

export default function Projects(): React.ReactNode {
    return (
        <main className="flex-1 relative z-10 flex flex-col gap-8 lg:gap-12 pt-10 lg:pt-16 animate-fade-in">
            <h1
                className="font-bold leading-none"
                style={{ fontSize: "clamp(2.25rem, 5vw, 3.5rem)" }}
            >
                Projects
            </h1>

            <div className="grid grid-cols-1 gap-6">
                {projects.map((project, i) => (
                    <a
                        key={i}
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group p-6 rounded-xl transition-all duration-300 
                                   hover:scale-[1.02] active:scale-[0.98]
                                   bg-[color-mix(in_srgb,var(--foreground)_4%,transparent)]
                                   border border-[color-mix(in_srgb,var(--foreground)_10%,transparent)]
                                   hover:border-[color-mix(in_srgb,var(--foreground)_20%,transparent)]
                                   cursor-pointer block"
                    >
                        <p className="text-xs font-medium tracking-widest uppercase opacity-40 mb-3">
                            {project.period}
                        </p>
                        <h2 className="font-medium text-lg mb-3 group-hover:text-[color-mix(in_srgb,var(--foreground)_80%,transparent)] transition-colors">
                            {project.title}
                        </h2>
                        <p className="text-sm opacity-60 leading-relaxed mb-5">
                            {project.description}
                        </p>

                        <div className="flex flex-wrap gap-2">
                            {project.tags.map(({ name, icon: Icon, mono }) => (
                                <span
                                    key={name}
                                    className="flex items-center gap-1.5 px-3 py-1.5 rounded text-sm font-medium
                                               bg-[color-mix(in_srgb,var(--foreground)_7%,transparent)]
                                               border border-[color-mix(in_srgb,var(--foreground)_12%,transparent)]
                                               hover:bg-[color-mix(in_srgb,var(--foreground)_12%,transparent)] transition-all"
                                >
                                    <Icon
                                        size="14px"
                                        {...(mono && { color: "currentColor", fill: "currentColor" })}
                                    />
                                    {name}
                                </span>
                            ))}
                        </div>
                    </a>
                ))}
            </div>
        </main>
    );
}