import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Star } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { Card } from "@/components/ui/card";

export function ProjectCard({ project }: { project: any }) {
  return (
    <Card className="group overflow-hidden p-0">
      <div className="relative aspect-[16/10] overflow-hidden bg-foreground/5">
        <Image src={project.image || "/project-flood.svg"} alt={project.title} fill unoptimized className="object-cover transition duration-500 group-hover:scale-105" />
        {project.featured && <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-primary px-3 py-1 text-xs font-bold text-white"><Star className="h-3 w-3" /> Featured</span>}
      </div>
      <div className="p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">{project.category}</p>
        <h3 className="mt-2 text-xl font-bold">{project.title}</h3>
        <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted">{project.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {(project.techStack || []).slice(0, 5).map((tech: string) => <span key={tech} className="rounded-full border border-border px-2.5 py-1 text-xs text-muted">{tech}</span>)}
        </div>
        <div className="mt-5 flex gap-2">
          {project.githubUrl && <Link href={project.githubUrl} target="_blank" className="inline-flex items-center gap-2 text-sm font-semibold hover:text-primary"><FaGithub className="h-4 w-4" /> Code</Link>}
          {project.liveUrl && <Link href={project.liveUrl} target="_blank" className="inline-flex items-center gap-2 text-sm font-semibold hover:text-primary"><ExternalLink className="h-4 w-4" /> Live</Link>}
        </div>
      </div>
    </Card>
  );
}
