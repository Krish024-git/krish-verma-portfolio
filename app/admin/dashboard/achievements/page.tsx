import { CollectionManager } from "@/components/admin/collection-manager";

export default function AchievementsAdminPage() {
  return <CollectionManager collection="achievements" title="Achievements" fields={[
    { name: "title", label: "Title" }, { name: "type", label: "Type" }, { name: "description", label: "Description", type: "textarea" },
    { name: "image", label: "Image", type: "file" }, { name: "link", label: "Link" }, { name: "date", label: "Date" }, { name: "isVisible", label: "Visible", type: "boolean" }
  ]} />;
}
