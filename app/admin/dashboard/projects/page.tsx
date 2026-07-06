import { CollectionManager } from "@/components/admin/collection-manager";

export default function ProjectsAdminPage() {
  return <CollectionManager collection="projects" title="Projects" fields={[
    { name: "title", label: "Title" }, { name: "slug", label: "Slug" }, { name: "description", label: "Description", type: "textarea" },
    { name: "content", label: "Detailed Markdown Content", type: "textarea" }, { name: "category", label: "Category" },
    { name: "tags", label: "Tags", type: "array" }, { name: "techStack", label: "Tech Stack", type: "array" },
    { name: "image", label: "Cover Image", type: "file" }, { name: "gallery", label: "Gallery URLs", type: "array" },
    { name: "videoUrl", label: "Video/Demo URL" }, { name: "githubUrl", label: "GitHub URL" }, { name: "liveUrl", label: "Live Demo URL" },
    { name: "paperUrl", label: "Research Paper PDF", type: "file" }, { name: "featured", label: "Featured", type: "boolean" }, { name: "isVisible", label: "Visible", type: "boolean" }
  ]} />;
}
