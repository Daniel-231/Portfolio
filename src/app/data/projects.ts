import ReactOriginalIcon from "react-devicons/react/original";
import NodejsOriginalIcon from "react-devicons/nodejs/original";
import TailwindOriginalIcon from "react-devicons/tailwindcss/original";
import NextjsOriginalIcon from "react-devicons/nextjs/original";
import TypescriptOriginalIcon from "react-devicons/typescript/original";
import FlaskOriginalIcon from "react-devicons/flask/original";
import PostgresqlOriginalIcon from "react-devicons/postgresql/original";
import SqliteOriginalIcon from "react-devicons/sqlite/original";
import type { Tag } from "./types";

export type Project = {
  title: string;
  description: string;
  link: string;
  period: string;
  tags: Tag[];
};

export const projects: Project[] = [
  {
    title: "Portfolio",
    description:
      "This site. Minimal, dark-first personal portfolio built with Next.js and Tailwind. Fully responsive with a clean layout focused on readability.",
    link: "https://github.com/Daniel-231/Portfolio",
    period: "2026",
    tags: [
      { name: "Next.js", icon: NextjsOriginalIcon },
      { name: "TypeScript", icon: TypescriptOriginalIcon },
      { name: "Tailwind", icon: TailwindOriginalIcon },
    ],
  },
  {
    title: "AI-Journal",
    description:
      "AI-powered journaling app that generates daily prompts, analyzes entries for mood and themes, and provides insights. Built with a React frontend and NodeJS backend, leveraging SQLite for storage.",
    link: "https://github.com/Daniel-231/AI-Journal",
    period: "2025",
    tags: [
      { name: "React", icon: ReactOriginalIcon },
      { name: "SQLite", icon: SqliteOriginalIcon },
      { name: "Node.js", icon: NodejsOriginalIcon },
      { name: "Tailwind", icon: TailwindOriginalIcon },
    ],
  },
  {
    title: "Personal Reviewer",
    description:
      "Fullstack web app that allows users to create and manage reviews for products, movies, etc. Features include user authentication, CRUD operations for reviews, and a responsive design. Built with React, Flask, and PostgreSQL.",
    link: "https://github.com/Daniel-231/Personal-Reviewer",
    period: "2025",
    tags: [
      { name: "React", icon: ReactOriginalIcon },
      { name: "TypeScript", icon: TypescriptOriginalIcon },
      { name: "PostgreSQL", icon: PostgresqlOriginalIcon },
      { name: "Flask", icon: FlaskOriginalIcon, mono: true },
    ],
  },
];
