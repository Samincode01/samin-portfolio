import type { Metadata } from "next";
import Link from "next/link";
import { HiArrowLeft } from "react-icons/hi2";
import Navbar from "@/components/navbar/Navbar";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import AllProjectsGrid from "@/components/projects/AllProjectsGrid";
import { getProjects } from "@/lib/api";
import { mergeProjectsList } from "@/lib/portfolio-mapper";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "All Projects | TARIF HASAN SAMIN",
  description:
    "Explore full-stack web applications, SaaS platforms, and e-commerce projects built by Tarif Hasan Samin.",
};

export default async function AllProjectsPage() {
  const apiProjects = await getProjects();
  const projects = mergeProjectsList(apiProjects);

  return (
    <>
      <Navbar />
      <main className="w-full overflow-x-hidden bg-[#1f242d]">
        <section
          className="section-shell"
          aria-labelledby="all-projects-heading"
        >
          <Container>
            <div className="mb-6 sm:mb-8">
              <Link
                href="/#projects"
                className="group inline-flex items-center gap-2 text-sm font-medium text-[#9ca3af] transition-colors duration-200 hover:text-[#00eeff]"
              >
                <HiArrowLeft
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:-translate-x-1"
                />
                <span>Back to Home</span>
              </Link>
            </div>

            <SectionHeading
              id="all-projects-heading"
              prefix="All"
              accent="Projects"
            />

            <p className="mx-auto mb-8 max-w-2xl text-center text-sm leading-7 text-[#9ca3af] sm:mb-10 sm:text-[15px] sm:leading-8">
              A complete collection of my full-stack web applications, SaaS
              platforms, and e-commerce builds.
            </p>

            <AllProjectsGrid projects={projects} />
          </Container>
        </section>
      </main>
    </>
  );
}
