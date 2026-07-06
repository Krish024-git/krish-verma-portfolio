import { CollectionManager } from "@/components/admin/collection-manager";

export default function SkillsAdminPage() {
  return <CollectionManager collection="skills" title="Skills" fields={[
    { name: "name", label: "Skill Name" }, { name: "category", label: "Category" }, { name: "level", label: "Progress Level", type: "number" },
    { name: "icon", label: "Icon Key" }, { name: "isVisible", label: "Visible", type: "boolean" }
  ]} />;
}
