import { CollectionManager } from "@/components/admin/collection-manager";

export default function NavigationAdminPage() {
  return <CollectionManager collection="navigation" title="Navigation" fields={[
    { name: "label", label: "Label" },
    { name: "href", label: "URL" },
    { name: "displayOrder", label: "Display Order", type: "number" },
    { name: "isVisible", label: "Visible", type: "boolean" }
  ]} />;
}
