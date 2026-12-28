import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/navbar/Navbar";
import ProjectDetailsContent from "@/components/projects/ProjectDetailsContent";
import { getProjectById } from "@/data/projects";
import { getProjects } from "@/lib/api";
import { mapApiProjectToProject } from "@/lib/portfolio-mapper";

export const dynamic = "force-dynamic";

type ProjectDetailsPageProps = {
  params: Promise<{ id: string }>;
};

async function resolveProject(id: string) {
  const apiProjects = await getProjects();
  const fromApi = apiProjects?.find((p) => p._id === id);
  if (fromApi) {
    return mapApiProjectToProject(fromApi);
  }
  return getProjectById(id) ?? null;
}

export async function generateMetadata({
  params,
}: ProjectDetailsPageProps): Promise<Metadata> {
  const { id } = await params;
  const project = await resolveProject(id);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: `${project.name} | TARIF HASAN SAMIN`,
    description: project.description,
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

  return (
    <>
      <Navbar />
      <main>
        <ProjectDetailsContent project={project} />
      </main>
    </>
  );
}
