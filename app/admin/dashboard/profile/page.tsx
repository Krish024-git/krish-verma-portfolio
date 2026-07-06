import { CollectionManager } from "@/components/admin/collection-manager";

export default function ProfileAdminPage() {
  return <CollectionManager collection="profile" title="Profile & Section Controls" fields={[
    { name: "name", label: "Name" }, { name: "title", label: "Professional Title" }, { name: "email", label: "Email" },
    { name: "resumeUrl", label: "Resume Upload / URL", type: "file" }, { name: "avatarUrl", label: "Avatar Upload / URL", type: "file" },
    { name: "heroTagline", label: "Hero Tagline", type: "textarea" }, { name: "backgroundVideoUrl", label: "Hero Background Video", type: "file" },
    { name: "summary", label: "Professional Summary", type: "textarea" },
    { name: "showAbout", label: "Show About", type: "boolean" }, { name: "showSkills", label: "Show Skills", type: "boolean" },
    { name: "showProjects", label: "Show Projects", type: "boolean" }, { name: "showResearch", label: "Show Research", type: "boolean" },
    { name: "showAchievements", label: "Show Achievements", type: "boolean" }, { name: "showBlogs", label: "Show Blogs", type: "boolean" },
    { name: "showContact", label: "Show Contact", type: "boolean" }
  ]} />;
}
