import { CollectionManager } from "@/components/admin/collection-manager";

export default function TestimonialsAdminPage() {
  return <CollectionManager collection="testimonials" title="Testimonials" fields={[
    { name: "name", label: "Name" },
    { name: "role", label: "Role" },
    { name: "company", label: "Company" },
    { name: "quote", label: "Quote", type: "textarea" },
    { name: "avatarUrl", label: "Avatar", type: "file" },
    { name: "rating", label: "Rating", type: "number" },
    { name: "displayOrder", label: "Display Order", type: "number" },
    { name: "isVisible", label: "Visible", type: "boolean" }
  ]} />;
}
