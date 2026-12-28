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
import { getPortfolio } from "@/lib/api";
import { hydratePortfolio } from "@/lib/portfolio-mapper";

export const dynamic = "force-dynamic";

export default async function Home() {
  const apiData = await getPortfolio();
  const portfolio = hydratePortfolio(apiData);

  return (
    <>
      <Navbar />
      <main className="w-full overflow-x-hidden">
        <Hero data={portfolio.hero} />
        <About profile={portfolio.aboutProfile} />
        <Skills categories={portfolio.skillCategories} />
        <WhatIBuild />
        <Education />
        <Experience />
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
