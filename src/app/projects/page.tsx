import type { Metadata } from "next";
import Link from "next/link";
import { HiArrowLeft } from "react-icons/hi2";
import Navbar from "@/components/navbar/Navbar";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import AllProjectsGrid from "@/components/projects/AllProjectsGrid";
import JsonLd from "@/components/seo/JsonLd";
import { getProjects } from "@/lib/api";
import { mergeProjectsList } from "@/lib/portfolio-mapper";
import {
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
} from "@/lib/seo";

export const dynamic = "force-dynamic";

const PROJECTS_TITLE = "Projects & Full-Stack Builds";
const PROJECTS_DESCRIPTION =
  "Explore full-stack web applications, SaaS platforms, and e-commerce projects built with React, Next.js, Node.js, and MongoDB by Tarif Hasan Samin.";

export const metadata: Metadata = {
  title: PROJECTS_TITLE,
  description: PROJECTS_DESCRIPTION,
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    type: "website",
    url: absoluteUrl("/projects"),
    siteName: SITE_NAME,
    title: `${PROJECTS_TITLE} | ${SITE_NAME}`,
    description: PROJECTS_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROJECTS_TITLE} | ${SITE_NAME}`,
    description: PROJECTS_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
};

export default async function AllProjectsPage() {
  const apiProjects = await getProjects();
  const projects = mergeProjectsList(apiProjects);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${absoluteUrl("/projects")}#webpage`,
        url: absoluteUrl("/projects"),
        name: `${PROJECTS_TITLE} | ${SITE_NAME}`,
        description: PROJECTS_DESCRIPTION,
        isPartOf: { "@id": `${SITE_URL}/#website` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Projects",
            item: absoluteUrl("/projects"),
          },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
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
              as="h1"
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
