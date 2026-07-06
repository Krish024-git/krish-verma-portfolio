import Image from "next/image";
import Link from "next/link";
import { Code2, ExternalLink, Sparkles } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { owner } from "@/lib/constants";

const repositories = [
  { name: "resume-intelligence-interviewer", description: "AI-powered interview preparation app with resume analysis and feedback.", url: "https://github.com/Krish024-git/resume-intelligence-interviewer" },
  { name: "ai-flood-monitoring-system-using-IoT", description: "IoT + ML capstone project for flood prediction and monitoring.", url: "https://github.com/Krish024-git/ai-flood-monitoring-system-using-IoT" },
  { name: "portfolio", description: "Modern Next.js portfolio with admin dashboard and animated UI.", url: "https://github.com/Krish024-git/portfolio" }
];

export function GitHubStats() {
  const username = owner.githubUsername;

  return (
    <div className="grid gap-5">
      <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-3xl border border-border bg-background/70 p-6 shadow-sm">
          <div className="flex items-center gap-2 text-sm font-semibold text-accent">
            <FaGithub className="h-4 w-4" /> GitHub Presence
          </div>
          <h3 className="mt-3 text-2xl font-black">Active coding profile with practical AI and full-stack work.</h3>
          <p className="mt-3 text-sm leading-6 text-muted">
            Yeh section aapke GitHub repositories, technical focus, aur hands-on project depth ko recruiters ke liye quickly dikhata hai.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href={`https://github.com/${username}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-2 text-sm font-medium transition hover:border-primary hover:bg-background/90">
              <FaGithub className="h-4 w-4" /> Visit GitHub
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-2 text-sm text-cyan-600">
              <Sparkles className="h-4 w-4" /> Open to collaborations
            </div>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-border bg-background/80 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-muted">Focus</p>
              <p className="mt-2 font-semibold">AI, ML, Full-Stack, Data Projects</p>
            </div>
            <div className="rounded-2xl border border-border bg-background/80 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-muted">Style</p>
              <p className="mt-2 font-semibold">Practical build-first developer</p>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-border bg-background/70 p-6 shadow-sm">
          <div className="flex items-center gap-2 text-sm font-semibold text-accent">
            <FaGithub className="h-4 w-4" /> GitHub Stats
          </div>
          <div className="mt-4 overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-cyan-500/10 via-transparent to-fuchsia-500/10 p-3">
            <div className="relative aspect-[4/3] w-full">
              <Image
                src={`https://github-readme-stats.vercel.app/api?username=${username}&show_icons=true&theme=transparent&hide_border=true&count_private=true`}
                alt="GitHub stats"
                fill
                className="object-contain"
                unoptimized
              />
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.1fr]">
        <div className="rounded-3xl border border-border bg-background/70 p-6 shadow-sm">
          <div className="flex items-center gap-2 text-sm font-semibold text-accent">
            <Code2 className="h-4 w-4" /> Featured Repositories
          </div>
          <div className="mt-4 space-y-3">
            {repositories.map((repo) => (
              <Link key={repo.name} href={repo.url} target="_blank" rel="noreferrer" className="block rounded-2xl border border-border p-4 transition hover:border-primary hover:bg-background/90">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-semibold">{repo.name}</h4>
                  <ExternalLink className="h-4 w-4 text-muted" />
                </div>
                <p className="mt-2 text-sm leading-6 text-muted">{repo.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
