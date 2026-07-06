import { CollectionManager } from "@/components/admin/collection-manager";

export default function FooterAdminPage() {
  return <CollectionManager collection="footer" title="Footer Settings" fields={[
    { name: "title", label: "Title" },
    { name: "description", label: "Description", type: "textarea" },
    { name: "copyright", label: "Copyright" }
  ]} />;
}
