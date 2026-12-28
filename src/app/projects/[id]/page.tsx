import { cache } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/navbar/Navbar";
import ProjectDetailsContent from "@/components/projects/ProjectDetailsContent";
import JsonLd from "@/components/seo/JsonLd";
import { getProjectById } from "@/data/projects";
import { getProjects } from "@/lib/api";
import { mapApiProjectToProject } from "@/lib/portfolio-mapper";
import {
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
  resolveSocialImage,
  truncateDescription,
} from "@/lib/seo";

export const dynamic = "force-dynamic";

type ProjectDetailsPageProps = {
  params: Promise<{ id: string }>;
};

const resolveProject = cache(async (id: string) => {
  const apiProjects = await getProjects();
  const fromApi = apiProjects?.find((p) => p._id === id);
  if (fromApi) {
    return mapApiProjectToProject(fromApi);
  }
  return getProjectById(id) ?? null;
});

export async function generateMetadata({
  params,
}: ProjectDetailsPageProps): Promise<Metadata> {
  const { id } = await params;
  const project = await resolveProject(id);

  if (!project) {
    return {
      title: "Project Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const canonicalPath = `/projects/${project.id}`;
  const description = truncateDescription(project.description);
  const socialImage = resolveSocialImage(project.image, project.name);

  return {
    title: project.name,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: "website",
      url: absoluteUrl(canonicalPath),
      siteName: SITE_NAME,
      title: project.name,
      description,
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: project.name,
      description,
      images: [socialImage],
    },
  };
}

export default async function ProjectDetailsPage({
  params,
}: ProjectDetailsPageProps) {
  const { id } = await params;
  const project = await resolveProject(id);

  if (!project) {
    notFound();
  }

  const pageUrl = absoluteUrl(`/projects/${project.id}`);
  const socialImage = resolveSocialImage(project.image, project.name);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${pageUrl}#project`,
        name: project.name,
        description: truncateDescription(project.description),
        applicationCategory: project.category || "WebApplication",
        image: socialImage.url,
        url: pageUrl,
        ...(project.liveUrl && project.liveUrl.startsWith("https://")
          ? { sameAs: project.liveUrl }
          : {}),
        author: {
          "@type": "Person",
          "@id": `${SITE_URL}/#person`,
          name: SITE_NAME,
          url: SITE_URL,
        },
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
          {
            "@type": "ListItem",
            position: 3,
            name: project.name,
            item: pageUrl,
          },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <Navbar />
      <main>
        <ProjectDetailsContent project={project} />
      </main>
    </>
  );
}
