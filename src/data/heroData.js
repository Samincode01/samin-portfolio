import { socialsData } from "@/data/socials";

export const heroData = {
  greeting: "Hello, I'm",
  name: "TARIF HASAN SAMIN",
  designationPrefix: "And I'm a",
  designation: "Full-Stack Developer",
  introduction:
    "I build modern, responsive, and scalable web applications using React, Next.js, Node.js, and MongoDB. Focused on clean code, intuitive user experiences, and turning ideas into reliable, production-ready solutions.",
  image: "/images/hero.jpg",
  resumeUrl: "/resume/resume.pdf",
  hireMeHref: "/#contact",
  socials: socialsData.map(({ id, label, href, icon }) => ({
    id,
    label,
    href,
    icon,
  })),
};