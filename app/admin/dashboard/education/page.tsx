import { CollectionManager } from "@/components/admin/collection-manager";

export default function EducationAdminPage() {
  return <CollectionManager collection="education" title="Education" fields={[
    { name: "institution", label: "Institution" }, { name: "degree", label: "Degree" }, { name: "period", label: "Period" },
    { name: "description", label: "Description", type: "textarea" }, { name: "isVisible", label: "Visible", type: "boolean" }
  ]} />;
}
