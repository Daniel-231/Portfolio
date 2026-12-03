import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/app/components/Hero";
import { profile } from "@/app/data/profile";
import { skills } from "@/app/data/skills";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home(): React.ReactNode {
  return (
    <main className="flex-1 relative z-10">
      <Hero />

      <div className="flex flex-col gap-20 lg:gap-24 py-6 lg:py-12 animate-fade-in">
        {/* STACK SECTION */}
        <section>
          <h2 className="text-xs font-medium tracking-[2px] uppercase opacity-60 mb-8">
            MY SKILLS
          </h2>

          {/* One column below 380px: two columns are narrower than the widest pill */}
          <div className="grid grid-cols-1 min-[380px]:grid-cols-2 md:grid-cols-4 gap-x-10 lg:gap-x-16 gap-y-12">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category} className="space-y-5">
                <h3 className="text-sm font-medium uppercase tracking-widest opacity-50">
                  {category}
                </h3>

                <div className="flex flex-wrap gap-3">
                  {items.map((skill) => {
                    const Icon = skill.icon;
                    return (
                      <div
                        key={skill.name}
                        className="flex items-center gap-2 px-5 py-2.5 rounded-3xl text-sm font-medium 
                     border transition-all hover:scale-105 active:scale-95
                     bg-[color-mix(in_srgb,var(--foreground)_6%,transparent)]
                     border-[color-mix(in_srgb,var(--foreground)_18%,transparent)]
                     hover:border-[color-mix(in_srgb,var(--foreground)_35%,transparent)]
                     hover:bg-[color-mix(in_srgb,var(--foreground)_9%,transparent)]"
                      >
                        <Icon
                          size="18px"
                          {...(skill.mono && { color: "currentColor", fill: "currentColor" })}
                        />
                        <span>{skill.name}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* BOTTOM CARDS */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              label: "INTERNSHIP",
              title: "Trust-IT Security Intelligence",
              period: "Jul 2024 – Mar 2025",
              desc: "Full-stack apps, web scraping pipelines, and AWS EC2 deployments.",
              href: "/experience",
            },
            {
              label: "FREELANCE",
              title: "Cosman-IT",
              period: "Jul - Dec 2025",
              desc: "AI chatbot with PDF reference handling, Flask APIs, and responsive UI improvements with HTML/Javascript/CSS/Bootstrap.",
              href: "/experience",
            },
            {
              label: "CONTACT",
              title: "Open to opportunities",
              period: "Athens, Greece • Remote",
              desc: profile.email,
              href: `mailto:${profile.email}`,
            },
          ].map((card, index) => (
            <Link
              key={card.title}
              href={card.href}
              className="group p-8 rounded-3xl border border-white/10 hover:border-white/30 
                         bg-white/5 hover:bg-white/10 hover:scale-[1.02] active:scale-[0.98]
                         transition-all duration-300"
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <p className="text-xs tracking-[1px] uppercase opacity-50 mb-3">
                {card.label}
              </p>
              <h2 className="font-medium text-xl mb-1">{card.title}</h2>
              <p className="text-sm opacity-60 mb-5">{card.period}</p>
              {/* The email has no natural break point: let it wrap in narrow cards */}
              <p className="text-sm opacity-75 leading-relaxed [overflow-wrap:anywhere]">{card.desc}</p>
            </Link>
          ))}
        </section>
      </div>
    </main>
  );
}
