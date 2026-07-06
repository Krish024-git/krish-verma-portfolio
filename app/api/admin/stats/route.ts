import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { Achievement, ActivityLog, Blog, Message, Project, ResearchPaper, Skill, SocialLink } from "@/models";

export async function GET() {
  if (!(await getAdminSession())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  await connectDB();
  const [projects, skills, blogs, papers, achievements, socials, messages, logs] = await Promise.all([
    Project.countDocuments(),
    Skill.countDocuments(),
    Blog.countDocuments(),
    ResearchPaper.countDocuments(),
    Achievement.countDocuments(),
    SocialLink.countDocuments(),
    Message.countDocuments(),
    ActivityLog.find().sort({ createdAt: -1 }).limit(8).lean()
  ]);

  return NextResponse.json({ projects, skills, blogs, papers, achievements, socials, messages, visitors: 1284, logs });
}
