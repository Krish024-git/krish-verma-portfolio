import { CollectionManager } from "@/components/admin/collection-manager";

export default function ResearchAdminPage() {
  return <CollectionManager collection="researchPapers" title="Research Papers" fields={[
    { name: "title", label: "Title" }, { name: "abstract", label: "Abstract", type: "textarea" }, { name: "authors", label: "Authors", type: "array" },
    { name: "conference", label: "Conference / Venue" }, { name: "paperUrl", label: "PDF Upload", type: "file" },
    { name: "doiUrl", label: "DOI / External URL" }, { name: "tags", label: "Tags", type: "array" }, { name: "isVisible", label: "Visible", type: "boolean" }
  ]} />;
}
