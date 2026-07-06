import { CollectionManager } from "@/components/admin/collection-manager";

export default function BlogsAdminPage() {
  return <CollectionManager collection="blogs" title="Blogs & Articles" fields={[
    { name: "title", label: "Title" }, { name: "slug", label: "Slug" }, { name: "excerpt", label: "Excerpt", type: "textarea" },
    { name: "content", label: "Markdown/Rich Text Content", type: "textarea" }, { name: "coverImage", label: "Cover Image", type: "file" },
    { name: "category", label: "Category" }, { name: "tags", label: "Tags", type: "array" }, { name: "seoTitle", label: "SEO Title" },
    { name: "seoDescription", label: "SEO Description", type: "textarea" }, { name: "isVisible", label: "Visible", type: "boolean" }
  ]} />;
}
