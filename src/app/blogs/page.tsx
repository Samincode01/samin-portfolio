import Navbar from "@/components/navbar/Navbar";
import SectionHeading from "@/components/ui/SectionHeading";
import Container from "@/components/ui/Container";
import BlogCard from "@/components/blogs/BlogCard";
import { blogsData } from "@/data/blogs";

export const metadata = {
  title: "Blogs | MD RIEAD MIA",
  description:
    "Articles on Next.js, React, JavaScript, UI/UX, and modern frontend development.",
};

export default function BlogsPage() {
  return (
    <>
      <Navbar />
      <main className="w-full overflow-x-hidden bg-[#1f242d]">
        <section className="section-shell" aria-labelledby="all-blogs-heading">
          <Container>
            <SectionHeading
              id="all-blogs-heading"
              prefix="All"
              accent="Blogs"
            />

            <p className="mx-auto mb-10 max-w-2xl text-center text-sm leading-7 text-[#9ca3af] sm:mb-12 sm:text-[15px] sm:leading-8">
              Explore practical articles on web development, design systems, and
              engineering habits that help you ship better interfaces.
            </p>

            <div className="grid grid-cols-1 gap-6 sm:gap-7 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {blogsData.map((blog) => (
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
