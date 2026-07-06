import { CollectionManager } from "@/components/admin/collection-manager";

export default function SocialsAdminPage() {
  return <CollectionManager collection="socialLinks" title="Social Profiles" fields={[
    { name: "platform", label: "Platform" }, { name: "url", label: "URL" }, { name: "username", label: "Username" },
    { name: "icon", label: "Icon Key", placeholder: "linkedin, github, leetcode, codechef, hackerrank, geeksforgeeks, email" },
    { name: "customIconUrl", label: "Custom Icon Upload", type: "file" }, { name: "displayOrder", label: "Display Order", type: "number" },
    { name: "isVisible", label: "Visible", type: "boolean" }
  ]} />;
}
