import { CollectionManager } from "@/components/admin/collection-manager";

export default function CertificatesAdminPage() {
  return <CollectionManager collection="certificates" title="Certificates" fields={[
    { name: "title", label: "Title" }, { name: "issuer", label: "Issuer" }, { name: "credentialUrl", label: "Credential URL" },
    { name: "fileUrl", label: "Certificate File", type: "file" }, { name: "date", label: "Date" }, { name: "isVisible", label: "Visible", type: "boolean" }
  ]} />;
}
