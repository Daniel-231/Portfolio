import ReactOriginalIcon from "react-devicons/react/original";
import NodejsOriginalIcon from "react-devicons/nodejs/original";
import PythonOriginalIcon from "react-devicons/python/original";
import MongodbOriginalIcon from "react-devicons/mongodb/original";
import AWSOriginalIcon from "react-devicons/amazonwebservices/original-wordmark";
import HtmlOriginalIcon from "react-devicons/html5/original";
import CssOriginalIcon from "react-devicons/css3/original";
import BootstrapOriginalIcon from "react-devicons/bootstrap/plain";
import FlaskOriginalIcon from "react-devicons/flask/original";
import AzureOriginalIcon from "react-devicons/azure/original-wordmark";
import JavascriptOriginalIcon from "react-devicons/javascript/original";
import type { Tag } from "./types";

export type ExperienceEntry = {
  title: string;
  company: string;
  location: string;
  period: string;
  bullets: string[];
  tags: Tag[];
};

export const experiences: ExperienceEntry[] = [
  {
    title: "Software Development Intern",
    company: "Trust-IT Security Intelligence",
    location: "Athens, Greece",
    period: "Jul 2024 - Mar 2025",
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
    title: "Freelance Software Engineer",
    company: "Cosman-IT",
    location: "Remote",
    period: "Jul - Dec 2025",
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
