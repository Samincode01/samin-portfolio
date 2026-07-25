export type Blog = {
  id: string;
  slug: string;
  title: string;
  category: string;
  image: string;
  excerpt: string;
  fullContent: string[];
  publishDate: string;
  readingTime: string;
  tags: string[];
  author: string;
  featured?: boolean;
};

export const blogsData: Blog[] = [
  {
    id: "1",
    slug: "mastering-nextjs-app-router",
    title: "Mastering the Next.js App Router in 2026",
    category: "Next.js",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
    excerpt:
      "A practical guide to building scalable App Router projects with clean route structure, server components, and performance-first patterns.",
    fullContent: [
      "The Next.js App Router has matured into the default way to build modern React applications. Understanding how layouts, server components, and streaming work together is essential for shipping fast, maintainable products.",
      "Start by keeping route segments intentional. Group related pages under clear folders, co-locate loading and error UI, and avoid oversized client boundaries. Push data fetching as close to the server as possible so the browser only hydrates interactive pieces.",
      "Performance is not an afterthought. Use next/image for media, prefer static generation where content is stable, and keep client components small. When you do need interactivity, isolate it behind clear component boundaries.",
      "Finally, treat metadata and accessibility as first-class features. Strong titles, descriptions, and semantic HTML improve both SEO and user experience across every device.",
    ],
    publishDate: "March 12, 2026",
    readingTime: "6 min read",
    tags: ["Next.js", "App Router", "React", "Performance"],
    author: "MD RIEAD MIA",
    featured: true,
  },
  {
    id: "2",
    slug: "react-component-patterns",
    title: "Clean React Component Patterns That Scale",
    category: "React",
    image:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=1200&q=80",
    excerpt:
      "Learn reusable component patterns that keep UI consistent, reduce duplication, and make large React codebases easier to maintain.",
    fullContent: [
      "Reusable components are the foundation of a healthy React codebase. The goal is not abstraction for its own sake, but clear ownership of UI responsibilities.",
      "Prefer composition over configuration. Small presentational pieces combined into feature components are easier to test and redesign than monolithic files packed with conditionals.",
      "Keep state local until it truly needs to be shared. Unnecessary context and prop drilling both create complexity. Lift state only when multiple siblings genuinely depend on the same source of truth.",
      "Establish naming and folder conventions early. Consistent patterns help every contributor understand where UI, hooks, and data helpers belong without guessing.",
    ],
    publishDate: "February 28, 2026",
    readingTime: "5 min read",
    tags: ["React", "Architecture", "UI", "Best Practices"],
    author: "MD RIEAD MIA",
    featured: true,
  },
  {
    id: "3",
    slug: "ui-ux-details-developers-miss",
    title: "UI/UX Details Developers Often Miss",
    category: "UI/UX",
    image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1200&q=80",
    excerpt:
      "Spacing, hierarchy, and micro-interactions quietly decide whether an interface feels polished or unfinished. Here is what to watch for.",
    fullContent: [
      "Pixel-perfect engineering is not only about matching a design file. It is about preserving visual rhythm: spacing systems, type scale, and alignment that users feel even when they cannot explain them.",
      "Hover and focus states communicate affordance. Buttons, cards, and links should respond clearly without becoming noisy. Subtle motion often feels more premium than dramatic animation.",
      "Contrast and readability matter on every breakpoint. Dark themes especially need careful gray values so body text remains comfortable to read for longer sessions.",
      "Before shipping, review the interface on mobile, tablet, and desktop. Many UX regressions appear only when layout constraints change.",
    ],
    publishDate: "February 10, 2026",
    readingTime: "4 min read",
    tags: ["UI/UX", "Design", "Frontend", "Accessibility"],
    author: "MD RIEAD MIA",
    featured: true,
  },
  {
    id: "4",
    slug: "javascript-essentials-for-modern-apps",
    title: "JavaScript Essentials for Modern Web Apps",
    category: "JavaScript",
    image:
      "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?auto=format&fit=crop&w=1200&q=80",
    excerpt:
      "Strengthen your fundamentals with async patterns, immutable data habits, and cleaner module design for production-ready JavaScript.",
    fullContent: [
      "Modern frameworks change quickly, but strong JavaScript fundamentals remain constant. Clear async handling, predictable data flow, and thoughtful module boundaries still separate fragile apps from reliable ones.",
      "Prefer explicit error handling around promises and fetch calls. Users should never be left with silent failures or empty screens when a request fails.",
      "Immutability makes UI updates easier to reason about. Treat state transitions as new values rather than hidden mutations whenever possible.",
      "Invest in readable naming and small pure helpers. Future you—and your teammates—will move faster when every function has an obvious job.",
    ],
    publishDate: "January 22, 2026",
    readingTime: "7 min read",
    tags: ["JavaScript", "Fundamentals", "Web Development"],
    author: "MD RIEAD MIA",
  },
  {
    id: "5",
    slug: "building-responsive-layouts-with-tailwind",
    title: "Building Responsive Layouts with Tailwind CSS",
    category: "Web Development",
    image:
      "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80",
    excerpt:
      "Create elegant responsive interfaces faster with utility-first CSS while keeping design tokens and spacing systems consistent.",
    fullContent: [
      "Tailwind accelerates layout work when you treat it as a design system, not a shortcut for random class lists. Define spacing, color, and typography scales and stick to them.",
      "Mobile-first breakpoints keep cascading decisions simple. Start with a strong single-column experience, then layer tablet and desktop enhancements.",
      "Avoid oversized class strings by extracting repeated patterns into reusable components. Consistency beats one-off styling every time.",
      "Pair Tailwind with semantic HTML so accessibility and SEO remain intact while the visual layer stays flexible.",
    ],
    publishDate: "January 8, 2026",
    readingTime: "5 min read",
    tags: ["Tailwind CSS", "Responsive Design", "CSS"],
    author: "MD RIEAD MIA",
  },
  {
    id: "6",
    slug: "programming-habits-for-frontend-engineers",
    title: "Programming Habits Every Frontend Engineer Needs",
    category: "Programming",
    image:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=80",
    excerpt:
      "From code reviews to deliberate practice, these habits help frontend engineers ship higher-quality work with more confidence.",
    fullContent: [
      "Great frontend work compounds through habits. Reading code carefully, writing smaller pull requests, and validating UI across devices all reduce expensive late-stage fixes.",
      "Make accessibility checks part of your definition of done. Keyboard navigation, labels, and contrast are product quality—not optional polish.",
      "Document decisions briefly. A short note about why a pattern was chosen saves hours of rediscovery later.",
      "Keep learning in public and in practice: rebuild small interfaces, study strong portfolios, and refine your own component library over time.",
    ],
    publishDate: "December 18, 2025",
    readingTime: "6 min read",
    tags: ["Programming", "Career", "Frontend"],
    author: "MD RIEAD MIA",
  },
];

export function getFeaturedBlogs(): Blog[] {
  return blogsData.filter((blog) => blog.featured).slice(0, 3);
}

export function getBlogBySlug(slug: string): Blog | undefined {
  return blogsData.find((blog) => blog.slug === slug);
}
