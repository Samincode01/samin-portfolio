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

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="w-full overflow-x-hidden">
        <Hero />
        <About />
        <Skills />
        <WhatIBuild />
        <Education />
        <Experience />
        <Services />
        <Projects />
        <WhyWorkWithMe />
        <FeaturedBlogs />
        <Contact />
      </main>
    </>
  );
}
