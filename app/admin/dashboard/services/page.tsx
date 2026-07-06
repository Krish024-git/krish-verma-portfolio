import { CollectionManager } from "@/components/admin/collection-manager";

export default function ServicesAdminPage() {
  return <CollectionManager collection="services" title="Services" fields={[
    { name: "title", label: "Title" },
    { name: "description", label: "Description", type: "textarea" },
    { name: "icon", label: "Icon" },
    { name: "image", label: "Image", type: "file" },
    { name: "ctaLabel", label: "CTA Label" },
    { name: "ctaUrl", label: "CTA URL" },
    { name: "displayOrder", label: "Display Order", type: "number" },
    { name: "isVisible", label: "Visible", type: "boolean" }
  ]} />;
}
