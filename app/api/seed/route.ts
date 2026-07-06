import { NextResponse } from "next/server";
import { hashPassword } from "@/lib/auth";
import { owner } from "@/lib/constants";
import { connectDB } from "@/lib/db";
import { fallbackAchievements, fallbackBlogs, fallbackEducation, fallbackExperience, fallbackProfile, fallbackProjects, fallbackResearch, fallbackSkills, fallbackSocials } from "@/lib/fallback-data";
import { Achievement, Blog, Education, Experience, Profile, Project, ResearchPaper, Skill, SocialLink, User } from "@/models";

export async function POST(req: Request) {
  const key = req.headers.get("x-seed-key");
  if (key !== process.env.JWT_SECRET) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  await connectDB();
  await User.findOneAndUpdate(
    { email: process.env.ADMIN_EMAIL || owner.email },
    { name: owner.name, email: process.env.ADMIN_EMAIL || owner.email, password: await hashPassword(process.env.ADMIN_PASSWORD || "ChangeMe123!"), role: "admin" },
    { upsert: true }
  );
  await Profile.findOneAndUpdate({}, fallbackProfile, { upsert: true });
  if (process.env.RESET_DB === "true") {
    await Promise.all([Project.deleteMany({}), Skill.deleteMany({}), SocialLink.deleteMany({}), ResearchPaper.deleteMany({}), Achievement.deleteMany({}), Blog.deleteMany({}), Education.deleteMany({}), Experience.deleteMany({})]);
  }
  await Promise.all([
    seedIfEmpty(Project, fallbackProjects),
    seedIfEmpty(Skill, fallbackSkills),
    seedIfEmpty(SocialLink, fallbackSocials),
    seedIfEmpty(ResearchPaper, fallbackResearch),
    seedIfEmpty(Achievement, fallbackAchievements),
    seedIfEmpty(Blog, fallbackBlogs),
    seedIfEmpty(Education, fallbackEducation),
    seedIfEmpty(Experience, fallbackExperience)
  ]);
  return NextResponse.json({ ok: true });
}

async function seedIfEmpty(Model: any, data: any[]) {
  if ((await Model.countDocuments()) === 0) {
    await Model.insertMany(data);
  }
}
