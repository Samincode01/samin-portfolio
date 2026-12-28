import Navbar from "@/components/navbar/Navbar";
import Hero from "@/components/hero/Hero";
import About from "@/components/about/About";
import Skills from "@/components/skills/Skills";
import WhatIBuild from "@/components/what-i-build/WhatIBuild";
import Education from "@/components/education/Education";
import Experience from "@/components/experience/Experience";
import Services from "@/components/services/Services";
import Projects from "@/components/projects/Projects";
import WhyWorkWithMe from "@/components/why-work-with-me/WhyWorkWithMe";
import FeaturedBlogs from "@/components/blogs/FeaturedBlogs";
import Contact from "@/components/contact/Contact";
import JsonLd from "@/components/seo/JsonLd";
import { getPortfolio } from "@/lib/api";
import { hydratePortfolio } from "@/lib/portfolio-mapper";
import {
  DEFAULT_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  resolveSocialImage,
} from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata = {
  alternates: {
    canonical: "/",
  },
};

export default async function Home() {
  const apiData = await getPortfolio();
  const portfolio = hydratePortfolio(apiData);

  const sameAs = portfolio.contact.socials
    .map((s) => s.href)
    .filter((href) => typeof href === "string" && href.startsWith("https://"));

  const emailMethod = portfolio.contact.methods.find((m) => m.id === "email");
  const knowsAbout = portfolio.skillCategories
    .flatMap((cat) => cat.skills.map((s) => s.name))
    .slice(0, 20);

  const personImage = resolveSocialImage(
    portfolio.hero.image,
    portfolio.hero.name,
  ).url;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: SITE_NAME,
        url: SITE_URL,
        jobTitle: portfolio.aboutProfile.role || "Full-Stack Developer",
        description: portfolio.hero.introduction || DEFAULT_DESCRIPTION,
        image: personImage,
        ...(emailMethod?.value ? { email: `mailto:${emailMethod.value}` } : {}),
        ...(sameAs.length > 0 ? { sameAs } : {}),
        ...(knowsAbout.length > 0 ? { knowsAbout } : {}),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        description: DEFAULT_DESCRIPTION,
        publisher: { "@id": `${SITE_URL}/#person` },
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <Navbar />
      <main className="w-full overflow-x-hidden">
        <Hero data={portfolio.hero} />
        <About profile={portfolio.aboutProfile} />
        <Skills categories={portfolio.skillCategories} />
        <WhatIBuild />
        <Education items={portfolio.education} />
        <Experience items={portfolio.experiences} />
        <Services
          services={portfolio.services}
          header={portfolio.servicesHeader}
        />
        <Projects
          projects={portfolio.featuredProjects}
          header={portfolio.projectsHeader}
        />
        <WhyWorkWithMe
          points={portfolio.whyPoints}
          leftContent={portfolio.whyLeft}
          header={portfolio.whyHeader}
        />
        <FeaturedBlogs
          blogs={portfolio.featuredBlogs}
          header={portfolio.blogsHeader}
        />
        <Contact
          contact={portfolio.contact}
          header={portfolio.contactHeader}
        />
      </main>
    </>
  );
}
