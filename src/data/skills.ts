export type SkillIconId =
  | "html5"
  | "css3"
  | "javascript"
  | "react"
  | "nextjs"
  | "tailwind"
  | "nodejs"
  | "express"
  | "python"
  | "mongodb"
  | "mysql"
  | "postgresql"
  | "git"
  | "figma"
  | "vscode"
  | "postman";

export type Skill = {
  name: string;
  percentage: number;
  icon: SkillIconId;
};

export type SkillCategory = {
  id: "frontend" | "backend" | "database" | "tools";
  title: string;
  skills: Skill[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend",
    skills: [
      { name: "HTML5", percentage: 97, icon: "html5" },
      { name: "CSS3", percentage: 92, icon: "css3" },
      { name: "JavaScript", percentage: 89, icon: "javascript" },
      { name: "React", percentage: 88, icon: "react" },
      { name: "Next.js", percentage: 88, icon: "nextjs" },
      { name: "Tailwind CSS", percentage: 87, icon: "tailwind" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    skills: [
      { name: "Node.js", percentage: 89, icon: "nodejs" },
      { name: "Express.js", percentage: 88, icon: "express" },
      { name: "Python", percentage: 86, icon: "python" },
    ],
  },
  {
    id: "database",
    title: "Database",
    skills: [
      { name: "MongoDB", percentage: 88, icon: "mongodb" },
      { name: "MySQL", percentage: 87, icon: "mysql" },
      { name: "PostgreSQL", percentage: 86, icon: "postgresql" },
    ],
  },
  {
    id: "tools",
    title: "Tools",
    skills: [
      { name: "Git", percentage: 90, icon: "git" },
      { name: "Figma", percentage: 88, icon: "figma" },
      { name: "VS Code", percentage: 87, icon: "vscode" },
      { name: "Postman", percentage: 86, icon: "postman" },
    ],
  },
];
