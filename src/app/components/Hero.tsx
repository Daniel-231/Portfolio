import React from "react";
import Link from "next/link";
import { CvButton } from "@/app/components/CvDialog";
import { profile } from "@/app/data/profile";

const outlineButton =
  "px-6 py-3 rounded-md font-medium text-sm tracking-wide opacity-60 hover:opacity-100 focus-visible:opacity-100 transition-opacity";
const outlineStyle = { border: "1px solid var(--foreground)" };

// Home page intro. The other pages get the compact header only.
export default function Hero(): React.ReactNode {
  const [firstName, ...rest] = profile.name.split(" ");

  return (
    <>
      <section className="min-h-[40vh] flex flex-col justify-center py-12 lg:py-16">
        <p className="text-sm font-medium tracking-widest uppercase opacity-60 mb-4">
          {profile.role} · {profile.location}
        </p>

        <h1
          className="font-bold leading-none mb-6"
          style={{ fontSize: "clamp(3rem, 8vw, 6rem)" }}
        >
          {firstName}
          <br />
          {rest.join(" ")}
        </h1>

        <p
          className="max-w-xl opacity-70 leading-relaxed mb-10"
          style={{ fontSize: "1.1rem" }}
        >
          {profile.summary}
        </p>

        <div className="flex flex-wrap gap-4">
          <Link
            href="/projects"
            className="px-6 py-3 rounded-md font-medium text-sm tracking-wide transition-opacity hover:opacity-80"
            style={{
              background: "var(--foreground)",
              color: "var(--background)",
            }}
          >
            View Projects
          </Link>
          <CvButton className={`${outlineButton} cursor-pointer`} style={outlineStyle}>
            View CV
          </CvButton>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={outlineButton}
            style={outlineStyle}
          >
            LinkedIn ↗
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className={outlineButton}
            style={outlineStyle}
          >
            GitHub ↗
          </a>
        </div>
      </section>

      <div
        className="w-full h-px opacity-10"
        style={{ background: "var(--foreground)" }}
      />
    </>
  );
}
