import ReactOriginalIcon from "react-devicons/react/original";
import NodejsOriginalIcon from "react-devicons/nodejs/original";
import PythonOriginalIcon from "react-devicons/python/original";
import MongodbOriginalIcon from "react-devicons/mongodb/original";
// Plain (single-colour) AWS logo: the "original" one has dark letters that
// vanish on the dark theme.
import AWSOriginalIcon from "react-devicons/amazonwebservices/plain-wordmark";
import HtmlOriginalIcon from "react-devicons/html5/original";
import CssOriginalIcon from "react-devicons/css3/original";
import BootstrapOriginalIcon from "react-devicons/bootstrap/plain";
import FlaskOriginalIcon from "react-devicons/flask/original";
// Logo without the wordmark: the wordmark is unreadable at pill size.
import AzureOriginalIcon from "react-devicons/azure/original";
import JavascriptOriginalIcon from "react-devicons/javascript/original";
import type { Tag } from "./types";

export type ExperienceEntry = {
  // Short label for the home page card, e.g. "Internship"
  kind: string;
  title: string;
  company: string;
  location: string;
  // Dates use an en dash with spaces: "Jul 2024 – Mar 2025"
  period: string;
  // One sentence for the home page card. Avoid long slash/joined/words: they
  // cannot wrap in a narrow card.
  summary: string;
  bullets: string[];
  tags: Tag[];
};

export const experiences: ExperienceEntry[] = [
  {
    kind: "Internship",
    title: "Software Development Intern",
    company: "Trust-IT Security Intelligence",
    location: "Athens, Greece",
    period: "Jul 2024 – Mar 2025",
    summary: "Full-stack apps, web scraping pipelines, and AWS EC2 deployments.",
    bullets: [
      "Built full-stack web applications using Python, JavaScript, React.js, MongoDB, and AWS EC2.",
      "Optimized code to improve load times and scalability.",
      "Built and maintained web scraping scripts, integrated into the main application.",
    ],
    tags: [
      { name: "React", icon: ReactOriginalIcon },
      { name: "Python", icon: PythonOriginalIcon },
      { name: "MongoDB", icon: MongodbOriginalIcon },
      { name: "Node.js", icon: NodejsOriginalIcon },
      { name: "AWS EC2", icon: AWSOriginalIcon },
    ],
  },
  {
    kind: "Freelance",
    title: "Freelance Software Engineer",
    company: "Cosman-IT",
    location: "Remote",
    period: "Jul – Dec 2025",
    summary:
      "AI chatbot with PDF reference handling, Flask APIs, and responsive UI improvements with HTML, JavaScript, CSS and Bootstrap.",
    bullets: [
      "Improved UI with HTML/CSS/Bootstrap and JavaScript for better responsiveness.",
      "Wrote RESTful APIs with Python Flask to handle data flow and backend logic.",
      "Added AI-driven chatbot features including user feedback and PDF reference handling.",
    ],
    tags: [
      { name: "HTML", icon: HtmlOriginalIcon },
      { name: "CSS", icon: CssOriginalIcon },
      { name: "JavaScript", icon: JavascriptOriginalIcon },
      { name: "Bootstrap", icon: BootstrapOriginalIcon },
      { name: "Flask", icon: FlaskOriginalIcon, mono: true },
      { name: "Python", icon: PythonOriginalIcon },
      { name: "Azure", icon: AzureOriginalIcon },
    ],
  },
];
