import React from "react";
import type { Metadata } from "next";
import TechTags from "@/app/components/TechTags";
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
                {projects.map((project) => (
                    // The whole card links to the project's GitHub repository
                    <a
                        key={project.title}
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="card card-link"
                    >
                        <p className="eyebrow mb-3">{project.period}</p>
                        <h2 className="font-medium text-xl sm:text-2xl mb-3">
                            {project.title}{" "}
                            {/* The arrow shows the card leaves the site; screen
                                readers get the same message in words */}
                            <span aria-hidden="true">↗</span>
                            <span className="sr-only">(opens on GitHub in a new tab)</span>
                        </h2>
                        <p className="text-sm opacity-75 leading-relaxed mb-6">
                            {project.description}
                        </p>

                        <TechTags tags={project.tags} />
                    </a>
                ))}
            </div>
        </main>
    );
}
