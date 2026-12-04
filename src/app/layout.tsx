import type { Metadata, Viewport } from "next";
import ContourBackground from "@/app/components/ContourBackground";
import SiteHeader from "@/app/components/SiteHeader";
import StructuredData from "@/app/components/StructuredData";
import SiteFooter from "@/app/components/SiteFooter";
import CvDialog from "@/app/components/CvDialog";
import CvContent from "@/app/components/CvContent";
import { DM_Sans, Sora } from "next/font/google";
import "./globals.css";


/* Old Original Fonts

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

*/

// New Fonts
const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

// Only for the name in the site header, next to the logo (see SiteHeader).
// Sora's round, wide letters echo the logo's circle and straight strokes.
// It is a variable font, so one file covers every weight.
const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
});


const siteUrl = "https://daniilklimenko.com";
const siteDescription =
  "Full-stack developer based in Athens, Greece, building end-to-end web applications with React, Next.js, Python, and AWS.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Daniil Klimenko — Full-Stack Developer",
    template: "%s · Daniil Klimenko",
  },
  description: siteDescription,
  keywords: [
    "Daniil Klimenko",
    "Full-Stack Developer",
    "Software Engineer",
    "React",
    "Next.js",
    "Python",
    "Portfolio",
    "Athens Greece",
  ],
  authors: [{ name: "Daniil Klimenko", url: siteUrl }],
  creator: "Daniil Klimenko",
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Daniil Klimenko",
    title: "Daniil Klimenko — Full-Stack Developer",
    description: siteDescription,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Daniil Klimenko — Full-Stack Developer",
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};

// Tints the mobile browser chrome (status bar / toolbar) so it matches the page
// instead of showing white bars. The theme here is a manual toggle rather than
// prefers-color-scheme, so a single tag that ThemeToggle rewrites on switch
// stays correct where media-scoped tags would follow the OS instead.
export const viewport: Viewport = {
  themeColor: "#0a0a0a",
};

// Runs while the HTML is parsed, before first paint, so a saved or OS-preferred
// light theme never flashes dark. Keep the logic in sync with ThemeToggle.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html
      lang="en"
      data-theme={"dark"}
      className={`${dmSans.variable} ${sora.variable} h-full antialiased`} // Passing Fonts
      suppressHydrationWarning // the inline script may change data-theme before hydration
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col">
        {/* Decorative page background, behind everything else */}
        <ContourBackground />
        <SiteHeader />
        {children}
        <SiteFooter />
        {/* The CV is rendered on the server and slotted into the pop-up */}
        <CvDialog>
          <CvContent />
        </CvDialog>
        {/* Invisible: tells search engines who and what the site is about */}
        <StructuredData />
      </body>
    </html>
  );
}
