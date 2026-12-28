import type { MetadataRoute } from "next";
import { getBlogs, getProjects } from "@/lib/api";
import { blogsData } from "@/data/blogs";
import { projectsData } from "@/data/projects";
import { SITE_URL, absoluteUrl, toValidIsoDate } from "@/lib/seo";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [apiBlogs, apiProjects] = await Promise.all([
    getBlogs(),
    getProjects(),
  ]);

  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: absoluteUrl("/projects"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: absoluteUrl("/blogs"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
  ];

  const publishedApiBlogs = (apiBlogs || []).filter(
    (b) => b.isPublished !== false && Boolean(b.slug),
  );

  const blogEntries: MetadataRoute.Sitemap =
    publishedApiBlogs.length > 0
      ? publishedApiBlogs.map((blog) => {
          const mod = toValidIsoDate(
            blog.updatedAt || blog.publishedAt || blog.createdAt,
          );
          return {
            url: absoluteUrl(`/blogs/${blog.slug}`),
            lastModified: mod ? new Date(mod) : now,
            changeFrequency: "monthly",
            priority: 0.75,
          };
        })
      : blogsData.map((blog) => {
          const mod = toValidIsoDate(blog.publishDate);
          return {
            url: absoluteUrl(`/blogs/${blog.slug}`),
            lastModified: mod ? new Date(mod) : now,
            changeFrequency: "monthly",
            priority: 0.75,
          };
        });

  const projectEntries: MetadataRoute.Sitemap =
    apiProjects && apiProjects.length > 0
      ? apiProjects.map((project) => {
          const mod = toValidIsoDate(project.updatedAt || project.createdAt);
          return {
            url: absoluteUrl(`/projects/${project._id}`),
            lastModified: mod ? new Date(mod) : now,
            changeFrequency: "monthly",
            priority: 0.7,
          };
        })
      : projectsData.map((project) => ({
          url: absoluteUrl(`/projects/${project.id}`),
          lastModified: now,
          changeFrequency: "monthly",
          priority: 0.7,
        }));

  return [...staticRoutes, ...blogEntries, ...projectEntries];
}
