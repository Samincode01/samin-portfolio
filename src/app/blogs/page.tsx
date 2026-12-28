import type { Metadata } from "next";
import Link from "next/link";
import { HiArrowLeft } from "react-icons/hi2";
import Navbar from "@/components/navbar/Navbar";
import SectionHeading from "@/components/ui/SectionHeading";
import Container from "@/components/ui/Container";
import BlogCard from "@/components/blogs/BlogCard";
import { getBlogs } from "@/lib/api";
import { mergeBlogsList } from "@/lib/portfolio-mapper";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Blogs | TARIF HASAN SAMIN",
  description:
    "Articles on Next.js, React, full-stack engineering, backend architecture, and modern web development.",
};

export default async function BlogsPage() {
  const apiBlogs = await getBlogs();
  const blogs = mergeBlogsList(apiBlogs);

  return (
    <>
      <Navbar />
      <main className="w-full overflow-x-hidden bg-[#1f242d]">
        <section className="section-shell" aria-labelledby="all-blogs-heading">
          <Container>
            <div className="mb-6 sm:mb-8">
              <Link
                href="/#blogs"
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
              id="all-blogs-heading"
              prefix="All"
              accent="Blogs"
            />

            <p className="mx-auto mb-10 max-w-2xl text-center text-sm leading-7 text-[#9ca3af] sm:mb-12 sm:text-[15px] sm:leading-8">
              Explore practical articles on full-stack web development, backend
              architecture, design systems, and engineering habits.
            </p>

            <div className="grid grid-cols-1 gap-6 sm:gap-7 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {blogs.map((blog) => (
                <BlogCard
                  key={blog.id}
                  slug={blog.slug}
                  title={blog.title}
                  category={blog.category}
                  image={blog.image}
                  excerpt={blog.excerpt}
                  publishDate={blog.publishDate}
                  readingTime={blog.readingTime}
                />
              ))}
            </div>
          </Container>
        </section>
      </main>
    </>
  );
}
