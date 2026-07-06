import Link from "next/link";
import { BarChart3, Briefcase, FileText, FolderKanban, GraduationCap, Image, Link2, Medal, MessageSquare, Navigation, Palette, Search, Sparkles, Star, Trophy, UserRound, Wrench } from "lucide-react";

const nav = [
  ["Overview", "/admin/dashboard", BarChart3],
  ["Profile", "/admin/dashboard/profile", UserRound],
  ["Projects", "/admin/dashboard/projects", FolderKanban],
  ["Blogs", "/admin/dashboard/blogs", FileText],
  ["Skills", "/admin/dashboard/skills", Sparkles],
  ["Socials", "/admin/dashboard/socials", Link2],
  ["Research", "/admin/dashboard/research", GraduationCap],
  ["Achievements", "/admin/dashboard/achievements", Trophy],
  ["Certificates", "/admin/dashboard/certificates", Medal],
  ["Education", "/admin/dashboard/education", GraduationCap],
  ["Experience", "/admin/dashboard/experience", Briefcase],
  ["Services", "/admin/dashboard/services", Wrench],
  ["Testimonials", "/admin/dashboard/testimonials", Star],
  ["SEO", "/admin/dashboard/seo", Search],
  ["Theme", "/admin/dashboard/theme", Palette],
  ["Navigation", "/admin/dashboard/navigation", Navigation],
  ["Footer", "/admin/dashboard/footer", FileText],
  ["Media", "/admin/dashboard/media", Image],
  ["Messages", "/admin/dashboard/messages", MessageSquare]
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="mx-auto grid w-full max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[260px_1fr] lg:px-8">
      <aside className="glass h-fit rounded-lg p-3 lg:sticky lg:top-24">
        <p className="px-3 py-2 text-sm font-bold text-muted">Admin Studio</p>
        <nav className="grid gap-1">
          {nav.map(([label, href, Icon]: any) => (
            <Link key={href} href={href} className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted transition hover:bg-foreground/10 hover:text-foreground">
              <Icon className="h-4 w-4" /> {label}
            </Link>
          ))}
        </nav>
      </aside>
      <section>{children}</section>
    </main>
  );
}
