"use client";

import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import ButtonLink from "@/components/ui/ButtonLink";
import BlogCard from "@/components/blogs/BlogCard";
import { Reveal, RevealItem, RevealStagger } from "@/components/ui/Reveal";
import { getFeaturedBlogs } from "@/data/blogs";

export default function FeaturedBlogs({ blogs, header }) {
  const featuredBlogs =
    blogs && blogs.length > 0 ? blogs.slice(0, 3) : getFeaturedBlogs();
  const prefix = header?.prefix ?? "Featured";
  const accent = header?.accent ?? "Blogs";
  const subtitle =
    header?.subtitle ??
    "Insights on frontend engineering, modern frameworks, and crafting polished user experiences.";

  return (
    <Section id="blogs" aria-labelledby="blogs-heading">
      <Reveal>
        <SectionHeading id="blogs-heading" prefix={prefix} accent={accent} />
      </Reveal>

      <Reveal>
        <p className="mx-auto mb-10 max-w-2xl text-center text-sm leading-7 text-[#9ca3af] sm:mb-12 sm:text-[15px] sm:leading-8">
          {subtitle}
        </p>
      </Reveal>

      <RevealStagger className="grid grid-cols-1 gap-6 sm:gap-7 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {featuredBlogs.map((blog) => (
          <RevealItem key={blog.id}>
            <BlogCard
              slug={blog.slug}
              title={blog.title}
              category={blog.category}
              image={blog.image}
              excerpt={blog.excerpt}
              publishDate={blog.publishDate}
              readingTime={blog.readingTime}
            />
          </RevealItem>
        ))}
      </RevealStagger>

      <Reveal className="mt-10 flex justify-center sm:mt-12">
        <ButtonLink href="/blogs" variant="outline" size="md">
          View All Blogs
        </ButtonLink>
      </Reveal>
    </Section>
  );
}
