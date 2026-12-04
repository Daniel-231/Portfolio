import ReactOriginalIcon from "react-devicons/react/original";
import NextjsOriginalIcon from "react-devicons/nextjs/original";
import TypescriptOriginalIcon from "react-devicons/typescript/original";
import PythonOriginalIcon from "react-devicons/python/original";
import NodejsOriginalIcon from "react-devicons/nodejs/original";
import MongodbOriginalIcon from "react-devicons/mongodb/original";
import DatabaseOriginalIcon from "react-devicons/sqldeveloper/original";
// Plain (single-colour) AWS logo: the "original" one has dark letters that
// vanish on the dark theme.
import AWSOriginalIcon from "react-devicons/amazonwebservices/plain-wordmark";
import FlaskOriginalIcon from "react-devicons/flask/original";
import GitOriginalIcon from "react-devicons/git/original";
import TailwindOriginalIcon from "react-devicons/tailwindcss/original";
import BootstrapOriginalIcon from "react-devicons/bootstrap/plain";
import SQLAlchemyOriginalIcon from "react-devicons/sqlalchemy/plain";
import ExpressOriginalIcon from "react-devicons/express/original";
import type { Tag } from "./types";

export const skills: Record<string, Tag[]> = {
  frontend: [
    { name: "React.js", icon: ReactOriginalIcon },
    { name: "Next.js", icon: NextjsOriginalIcon },
    { name: "React Native", icon: ReactOriginalIcon },
    { name: "TypeScript", icon: TypescriptOriginalIcon },
    { name: "Tailwind", icon: TailwindOriginalIcon },
    { name: "Bootstrap", icon: BootstrapOriginalIcon },
  ],
  data: [
    { name: "MongoDB", icon: MongodbOriginalIcon },
    { name: "SQL", icon: DatabaseOriginalIcon },
    { name: "SQLAlchemy", icon: SQLAlchemyOriginalIcon, mono: true },
  ],
  tools: [
    { name: "AWS EC2", icon: AWSOriginalIcon },
    { name: "Git", icon: GitOriginalIcon },
  ],
  backend: [
    { name: "Node.js", icon: NodejsOriginalIcon },
    { name: "Express.js", icon: ExpressOriginalIcon, mono: true },
    { name: "Python", icon: PythonOriginalIcon },
    { name: "Flask", icon: FlaskOriginalIcon, mono: true },
  ],
};
