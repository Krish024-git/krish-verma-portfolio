import { Section } from "@/components/section";
import { Card } from "@/components/ui/card";
import { getBlogs } from "@/lib/data";

export default async function BlogPage() {
  const blogs = (await getBlogs()) as any[];
  return (
    <main>
      <Section eyebrow="Blog" title="Articles and technical notes" description="Markdown content, SEO metadata, categories, and tags are all managed through admin CRUD.">
        <div className="grid gap-5 md:grid-cols-2">
          {blogs.map((blog) => <Card key={blog.slug}><p className="text-sm text-accent">{blog.category}</p><h3 className="mt-2 text-2xl font-bold">{blog.title}</h3><p className="mt-3 leading-7 text-muted">{blog.excerpt}</p></Card>)}
        </div>
      </Section>
    </main>
  );
}
