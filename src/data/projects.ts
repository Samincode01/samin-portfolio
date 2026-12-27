export type ProjectFilterCategory = "Full-Stack" | "SaaS" | "E-Commerce";

export type Project = {
  id: string;
  name: string;
  description: string;
  detailedDescription: string;
  challenges: string[];
  futureImprovements: string[];
  image: string;
  banner: string;
  category: string;
  filterCategories: ProjectFilterCategory[];
  featured?: boolean;
  technologies: string[];
  liveUrl: string;
  githubClientUrl: string;
  githubServerUrl: string;
};

export const projectsData: Project[] = [
    {
    id: "edunexus",
    name: "EduNexus - School Management System",
    description:
      "A comprehensive school management platform featuring role-based dashboards, academic management, attendance tracking, and AI-powered teacher insights.",
    detailedDescription:
      "EduNexus is a comprehensive school management platform designed to simplify academic administration and improve communication between administrators, teachers, and students. Built with Next.js, TypeScript, Node.js, Express.js, Prisma, and BetterAuth, the platform provides role-based dashboards and tools for managing attendance, assignments, examinations, results, and notices. It also includes AI-powered teacher-side insights that analyze attendance, results, and assignment data through visualizations and summaries.\n\nI contributed to secure authentication and role-based access control, the student dashboard, navigation components, notices, assignments, attendance data fixes, examinations, and results. I also worked on AI-powered teacher insights and data visualizations. The platform was collaboratively developed by our team, Byte Code Breakers, and our team achieved 2nd place in the Programming Hero Endgame Final Project Presentation.",
    challenges: [
      "Implementing secure authentication and role-based access for administrators, teachers, and students.",
      "Working with interconnected academic data involving attendance, assignments, examinations, and results.",
      "Developing useful AI-powered insights from academic data and presenting them through clear visualizations.",
      "Collaborating across frontend and backend development tasks within a team workflow.",
    ],
    futureImprovements: [
      "Expand AI-powered academic analytics and student performance insights.",
      "Introduce real-time notifications for assignments, attendance, and examination updates.",
      "Improve reporting capabilities with downloadable academic reports.",
      "Add more tools for communication between teachers, students, and administrators.",
    ],
    image: "/images/project_images/edunexus.png",
    banner: "/images/project_images/edunexus.png",
    category: "Full Stack Web Application",
    filterCategories: ["Full-Stack", "SaaS"],
    featured: true,
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "Prisma",
      "BetterAuth",
      "AI Integration",
    ],
    liveUrl: "https://school-management-system-psi-ten.vercel.app",
    githubClientUrl:
      "https://github.com/JubairAhammedJubu/school-management-system",
    githubServerUrl:
      "https://github.com/JubairAhammedJubu/EduNexus-Server",
  },

  {
    id: "fitverse",
    name: "FitVerse - Fitness Management SaaS",
    description:
      "A full-stack fitness management platform featuring role-based dashboards, trainer booking, memberships, and a community forum.",
    detailedDescription:
      "FitVerse is a modern fitness management SaaS application built with the MERN stack. It provides separate experiences for members, trainers, and administrators through secure role-based authentication. Members can browse trainers, book available slots, purchase memberships, and participate in community discussions. Trainers manage schedules and clients, while administrators oversee users, trainers, memberships, and platform activities through a dedicated dashboard.",
    challenges: [
      "Implementing secure role-based authentication and route protection using Firebase Authentication and JWT.",
      "Designing scalable dashboards with different permissions for members, trainers, and administrators.",
      "Managing complex data relationships between trainers, bookings, memberships, forums, and users.",
    ],
    futureImprovements: [
      "Integrate online payment gateways such as Stripe for memberships.",
      "Add real-time notifications for bookings and trainer approvals.",
      "Implement workout tracking and personalized fitness analytics.",
    ],
    image: "/images/project_images/project-2.png",
    banner: "/images/project_images/project-2.png",
    category: "Full Stack Web Application",
    filterCategories: ["Full-Stack", "SaaS"],
    featured: true,
    technologies: [
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Firebase",
      "JWT",
    ],
    liveUrl: "https://fitverse-client.vercel.app/",
    githubClientUrl: "https://github.com/Samincode01/fitverse-client",
    githubServerUrl: "https://github.com/Samincode01/fitverse-server",
  },

  {
    id: "drivefleet",
    name: "DriveFleet - Car Rental Platform",
    description:
      "A full-stack car rental platform with secure authentication, vehicle management, booking system, and responsive dashboards.",
    detailedDescription:
      "DriveFleet is a responsive car rental platform that allows users to browse available vehicles, reserve cars, and manage bookings. Administrators can add, update, and manage vehicles while monitoring reservations through a dedicated dashboard. The application emphasizes clean UI, secure authentication, and scalable backend architecture using the MERN stack.",
    challenges: [
      "Implementing secure JWT authentication for protected routes.",
      "Building a responsive booking workflow across multiple devices.",
      "Managing vehicle availability and booking state efficiently.",
    ],
    futureImprovements: [
      "Integrate online payments for reservations.",
      "Add vehicle reviews and ratings.",
      "Implement email confirmations and booking notifications.",
    ],
    image: "/images/project_images/project-1.png",
    banner: "/images/project_images/project-1.png",
    category: "Full Stack Web Application",
    filterCategories: ["Full-Stack"],
    featured: true,
    technologies: [
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Firebase",
      "JWT",
    ],
    liveUrl: "https://drivefleet-client-eight-sooty.vercel.app/",
    githubClientUrl: "https://github.com/Samincode01/drivefleet-client",
    githubServerUrl: "https://github.com/Samincode01/drivefleet-server",
  },

  {
    id: "techbazaar",
    name: "TechBazaar - Electronics E-Commerce",
    description:
      "A full-stack e-commerce platform for buying and selling electronics with authentication, shopping cart, and admin management.",
    detailedDescription:
      "TechBazaar is a modern e-commerce platform built with the MERN stack. Users can browse electronic products, search by category, manage shopping carts, and place orders through a responsive interface. Administrators have access to dashboards for managing products, users, and orders, providing a complete online shopping solution with secure authentication and RESTful APIs.",
    challenges: [
      "Creating a scalable product management system with CRUD operations.",
      "Developing a responsive shopping experience across desktop and mobile devices.",
      "Implementing secure authentication and protected admin functionality.",
    ],
    futureImprovements: [
      "Add Stripe payment gateway integration.",
      "Implement wishlist and product comparison features.",
      "Introduce order tracking and personalized product recommendations.",
    ],
    image: "/images/project_images/project-3.png",
    banner: "/images/project_images/project-3.png",
    category: "Full Stack E-Commerce",
    filterCategories: ["Full-Stack", "E-Commerce"],
    featured: false,
    technologies: [
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Firebase",
      "JWT",
    ],
    liveUrl: "https://techbazaar-rosy.vercel.app",
    githubClientUrl: "https://github.com/Samincode01/techbazaar-client",
    githubServerUrl: "https://github.com/Samincode01/techbazaar-server",
  },
];


export function getFeaturedProjects(): Project[] {
  return projectsData.filter((project) => project.featured).slice(0, 3);
}

export function getProjectById(id: string): Project | undefined {
  return projectsData.find((project) => project.id === id);
}