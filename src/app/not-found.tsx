import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="flex-1 relative z-10 flex flex-col items-start gap-6 pt-10 lg:pt-16 animate-fade-in">
      <p className="text-xs font-medium tracking-[2px] uppercase opacity-60">
        Error 404
      </p>

      <h1
        className="font-bold leading-none"
        style={{ fontSize: "clamp(2.25rem, 5vw, 3.5rem)" }}
      >
        Page not found
      </h1>

      <p className="text-sm opacity-75 leading-relaxed max-w-xl">
        This page does not exist. The link is broken or the page has moved.
      </p>

      <Link
        href="/"
        className="px-6 py-3 rounded-md font-medium text-sm tracking-wide transition-opacity hover:opacity-80"
        style={{
          background: "var(--foreground)",
          color: "var(--background)",
        }}
      >
        Back to home
      </Link>
    </main>
  );
}
