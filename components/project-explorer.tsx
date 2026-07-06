"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { ProjectCard } from "@/components/project-card";

export function ProjectExplorer({ projects }: { projects: any[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const categories = ["All", ...Array.from(new Set(projects.map((project) => project.category).filter(Boolean)))];
  const filtered = useMemo(() => projects.filter((project) => {
    const matchCategory = category === "All" || project.category === category;
    const haystack = `${project.title} ${project.description} ${(project.techStack || []).join(" ")}`.toLowerCase();
    return matchCategory && haystack.includes(query.toLowerCase());
  }), [projects, query, category]);

  return (
    <div className="grid gap-6">
      <div className="glass grid gap-3 rounded-lg p-3 md:grid-cols-[1fr_auto]">
        <label className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search projects, tech stack, or category" className="pl-9" />
        </label>
        <div className="flex flex-wrap gap-2">
          {categories.map((item) => (
            <button key={item} onClick={() => setCategory(item)} className={`rounded-full border px-3 py-2 text-sm transition ${category === item ? "border-primary bg-primary text-white" : "border-border hover:border-primary"}`}>
              {item}
            </button>
          ))}
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => <ProjectCard key={project.slug || project.title} project={project} />)}
      </div>
    </div>
  );
}
