import { CollectionManager } from "@/components/admin/collection-manager";

export default function MessagesAdminPage() {
  return <CollectionManager collection="messages" title="Messages" fields={[
    { name: "name", label: "Name" }, { name: "email", label: "Email" }, { name: "subject", label: "Subject" },
    { name: "message", label: "Message", type: "textarea" }, { name: "status", label: "Status" }
  ]} />;
}
