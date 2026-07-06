import { CollectionManager } from "@/components/admin/collection-manager";

export default function SeoAdminPage() {
  return <CollectionManager collection="seoSettings" title="SEO Settings" fields={[
    { name: "title", label: "Default Title" },
    { name: "description", label: "Default Description", type: "textarea" },
    { name: "keywords", label: "Keywords", type: "array" },
    { name: "ogImage", label: "Open Graph Image", type: "file" },
    { name: "canonicalUrl", label: "Canonical URL" },
    { name: "robots", label: "Robots" }
  ]} />;
}
