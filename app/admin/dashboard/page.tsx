import { Card } from "@/components/ui/card";
import { connectDB } from "@/lib/db";
import { Achievement, ActivityLog, Blog, MediaAsset, Message, Project, ResearchPaper, Service, Skill, SocialLink, Testimonial } from "@/models";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  let projects = 0, skills = 0, blogs = 0, papers = 0, achievements = 0, socials = 0, services = 0, testimonials = 0, media = 0, messages = 0;
  let logs: any[] = [];
  try {
    await connectDB();
    [projects, skills, blogs, papers, achievements, socials, services, testimonials, media, messages, logs] = await Promise.all([
      Project.countDocuments(), Skill.countDocuments(), Blog.countDocuments(), ResearchPaper.countDocuments(),
      Achievement.countDocuments(), SocialLink.countDocuments(), Service.countDocuments(), Testimonial.countDocuments(),
      MediaAsset.countDocuments(), Message.countDocuments(), ActivityLog.find().sort({ createdAt: -1 }).limit(8).lean()
    ]);
  } catch {
    logs = [];
  }
  const stats = { projects, skills, blogs, papers, achievements, socials, services, testimonials, media, messages };
  return (
    <div className="grid gap-6">
      <div><p className="text-sm font-semibold text-accent">Analytics</p><h1 className="text-3xl font-black">Dashboard overview</h1></div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Object.entries(stats).map(([label, value]) => <Card key={label}><p className="text-sm capitalize text-muted">{label}</p><p className="mt-2 text-3xl font-black">{value}</p></Card>)}
      </div>
      <Card>
        <h2 className="text-xl font-bold">Recent activity</h2>
        <div className="mt-4 grid gap-3">
          {(logs as any[]).map((log) => <div key={String(log._id)} className="rounded-lg border border-border p-3 text-sm"><span className="font-semibold">{log.action}</span> {log.collectionName || log.collection}<p className="text-xs text-muted">{new Date(log.createdAt).toLocaleString()}</p></div>)}
        </div>
      </Card>
    </div>
  );
}
