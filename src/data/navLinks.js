export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "blogs", label: "Blogs", href: "/blogs" },
  { id: "contact", label: "Contact" },
];

export const navSectionIds = navLinks
  .filter((link) => !link.href)
  .map((link) => link.id);
