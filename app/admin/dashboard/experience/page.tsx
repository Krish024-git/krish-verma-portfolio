import { CollectionManager } from "@/components/admin/collection-manager";

export default function ExperienceAdminPage() {
  return <CollectionManager collection="experience" title="Experience" fields={[
    { name: "company", label: "Company" }, { name: "role", label: "Role" }, { name: "period", label: "Period" },
    { name: "description", label: "Description", type: "textarea" }, { name: "isVisible", label: "Visible", type: "boolean" }
  ]} />;
}
