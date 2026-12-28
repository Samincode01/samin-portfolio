import { cache } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HiArrowLeft, HiOutlineClock } from "react-icons/hi2";
import { FiCalendar, FiUser } from "react-icons/fi";
import Navbar from "@/components/navbar/Navbar";
import OptimizedImage from "@/components/ui/OptimizedImage";
import Container from "@/components/ui/Container";
import TechBadge from "@/components/ui/TechBadge";
import ButtonLink from "@/components/ui/ButtonLink";
import JsonLd from "@/components/seo/JsonLd";
import { getBlogBySlug, type Blog } from "@/data/blogs";
import { getBlogBySlugApi } from "@/lib/api";
import { mapApiBlogToBlog } from "@/lib/portfolio-mapper";
import {
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
  resolveSocialImage,
  toValidIsoDate,
  truncateDescription,
} from "@/lib/seo";

export const dynamic = "force-dynamic";

type BlogDetailsPageProps = {
  params: Promise<{ slug: string }>;
};

type ResolvedBlog = {
  blog: Blog;
  publishedTime?: string;
  modifiedTime?: string;
  rawCoverImage?: string;
};

const getPublishedBlog = cache(
  async (slug: string): Promise<ResolvedBlog | null> => {
    const fromApi = await getBlogBySlugApi(slug);
    if (fromApi) {
      if (fromApi.isPublished === false) {
        return null;
      }
      return {
        blog: mapApiBlogToBlog(fromApi),
        publishedTime: toValidIsoDate(fromApi.publishedAt || fromApi.createdAt),
        modifiedTime: toValidIsoDate(fromApi.updatedAt),
        rawCoverImage: fromApi.coverImage,
      };
    }

    const fallback = getBlogBySlug(slug);
    if (!fallback) return null;

    return {
      blog: fallback,
      publishedTime: toValidIsoDate(fallback.publishDate),
      rawCoverImage: fallback.image,
    };
  },
);

export async function generateMetadata({
  params,
}: BlogDetailsPageProps): Promise<Metadata> {
  const { slug } = await params;
  const resolved = await getPublishedBlog(slug);

  if (!resolved) {
    return {
      title: "Article Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const { blog, publishedTime, modifiedTime, rawCoverImage } = resolved;
  const canonicalPath = `/blogs/${blog.slug}`;
  const description = truncateDescription(
    blog.excerpt || blog.fullContent.join(" "),
  );
  const socialImage = resolveSocialImage(rawCoverImage || blog.image, blog.title);

  return {
    title: blog.title,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: "article",
      url: absoluteUrl(canonicalPath),
      siteName: SITE_NAME,
      title: blog.title,
      description,
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
      authors: [SITE_NAME],
      ...(blog.tags.length > 0 ? { tags: blog.tags } : {}),
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: blog.title,
      description,
      images: [socialImage],
    },
  };
}

export default async function BlogDetailsPage({ params }: BlogDetailsPageProps) {
  const { slug } = await params;
  const resolved = await getPublishedBlog(slug);

  if (!resolved) {
    notFound();
  }

  const { blog, publishedTime, modifiedTime, rawCoverImage } = resolved;
  const pageUrl = absoluteUrl(`/blogs/${blog.slug}`);
  const description = truncateDescription(
    blog.excerpt || blog.fullContent.join(" "),
  );
  const socialImage = resolveSocialImage(rawCoverImage || blog.image, blog.title);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${pageUrl}#article`,
        headline: blog.title,
        description,
        image: socialImage.url,
        url: pageUrl,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": pageUrl,
        },
        ...(publishedTime ? { datePublished: publishedTime } : {}),
        ...(modifiedTime ? { dateModified: modifiedTime } : {}),
        author: {
          "@type": "Person",
          "@id": `${SITE_URL}/#person`,
          name: SITE_NAME,
          url: SITE_URL,
        },
        publisher: {
          "@type": "Person",
          "@id": `${SITE_URL}/#person`,
          name: SITE_NAME,
          url: SITE_URL,
        },
        ...(blog.tags.length > 0 ? { keywords: blog.tags.join(", ") } : {}),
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
            name: "Blogs",
            item: absoluteUrl("/blogs"),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: blog.title,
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
      <main className="overflow-x-hidden bg-[#1f242d] text-white">
        <article>
          <div className="relative isolate min-h-[240px] overflow-hidden sm:min-h-[320px] lg:min-h-[420px]">
            <OptimizedImage
              src={blog.image}
              alt={blog.title}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1f242d] via-[#1f242d]/75 to-[#1f242d]/35" />

            <Container className="absolute inset-x-0 bottom-0 z-10 px-4 pb-8 sm:px-6 sm:pb-10 lg:px-10">
              <TechBadge className="bg-[#1f242d]/70 backdrop-blur-sm">
                {blog.category}
              </TechBadge>
              <h1 className="mt-3 max-w-4xl break-words text-2xl font-bold sm:text-4xl lg:text-5xl">
                {blog.title}
              </h1>
            </Container>
          </div>

          <Container className="px-4 py-8 sm:px-6 sm:py-12 lg:px-10 lg:py-14">
            <ButtonLink
              href="/blogs"
              variant="outline"
              size="sm"
              className="mb-6 px-5 sm:mb-8"
            >
              <HiArrowLeft size={16} />
              Back to Blogs
            </ButtonLink>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#9ca3af]">
              <span className="inline-flex items-center gap-1.5">
                <FiUser size={14} aria-hidden="true" />
                {blog.author}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FiCalendar size={14} aria-hidden="true" />
                {blog.publishDate}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <HiOutlineClock size={15} aria-hidden="true" />
                {blog.readingTime}
              </span>
            </div>

            <div className="mt-8 space-y-5 sm:mt-10">
              {blog.fullContent.map((block, index) => {
                if (block.startsWith("## ")) {
                  return (
                    <h2
                      key={`${index}-${block.slice(0, 20)}`}
                      className="max-w-3xl pt-3 text-xl font-bold text-white sm:text-2xl"
                    >
                      {block.replace(/^##\s+/, "")}
                    </h2>
                  );
                }
                return (
                  <p
                    key={`${index}-${block.slice(0, 20)}`}
                    className="max-w-3xl whitespace-pre-line text-sm leading-7 text-[#cfd5de] sm:text-[15px] sm:leading-8"
                  >
                    {block}
                  </p>
                );
              })}
            </div>

            {blog.tags.length > 0 && (
              <div className="mt-10 sm:mt-12">
                <h2 className="text-lg font-bold sm:text-xl">Tags</h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {blog.tags.map((tag) => (
                    <TechBadge key={tag}>{tag}</TechBadge>
                  ))}
                </div>
              </div>
            )}
          </Container>
        </article>
      </main>
    </>
  );
}
