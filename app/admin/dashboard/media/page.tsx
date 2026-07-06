import { CollectionManager } from "@/components/admin/collection-manager";

export default function MediaAdminPage() {
  return <CollectionManager collection="media" title="Media Library" fields={[
    { name: "title", label: "Title" },
    { name: "url", label: "File URL", type: "file" },
    { name: "type", label: "Type" },
    { name: "alt", label: "Alt Text" },
    { name: "caption", label: "Caption", type: "textarea" },
    { name: "cloudinaryPublicId", label: "Cloudinary Public ID" },
    { name: "displayOrder", label: "Display Order", type: "number" },
    { name: "isVisible", label: "Visible", type: "boolean" }
  ]} />;
}
