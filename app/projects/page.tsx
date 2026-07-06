import { Section } from "@/components/section";
import { ProjectExplorer } from "@/components/project-explorer";
import { getProjects } from "@/lib/data";

export default async function ProjectsPage() {
  const projects = (await getProjects()) as any[];
  return (
    <main>
      <Section eyebrow="Projects" title="Production-style project showcase" description="Search and filter hooks are ready in the data model, with CRUD-backed image galleries, tech stacks, demo links, and paper uploads.">
        <ProjectExplorer projects={projects} />
      </Section>
    </main>
  );
}
