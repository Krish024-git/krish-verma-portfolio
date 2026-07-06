import dotenv from "dotenv";
import { hashPassword } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { owner } from "@/lib/constants";
import { fallbackAchievements, fallbackBlogs, fallbackEducation, fallbackExperience, fallbackProfile, fallbackProjects, fallbackResearch, fallbackSkills, fallbackSocials } from "@/lib/fallback-data";
import { Achievement, Blog, Education, Experience, Profile, Project, ResearchPaper, Skill, SocialLink, User } from "@/models";

dotenv.config({ path: ".env.local" });

async function main() {
  await connectDB();
  const adminEmail = process.env.ADMIN_EMAIL || owner.email;
  const adminPassword = process.env.ADMIN_PASSWORD || "ChangeMe123!";

  await User.findOneAndUpdate(
    { email: adminEmail },
    { name: owner.name, email: adminEmail, password: await hashPassword(adminPassword), role: "admin" },
    { upsert: true }
  );

  await Profile.findOneAndUpdate({}, fallbackProfile, { upsert: true });

  if (process.env.RESET_DB === "true") {
    await Project.deleteMany({});
    await Skill.deleteMany({});
    await SocialLink.deleteMany({});
    await ResearchPaper.deleteMany({});
    await Achievement.deleteMany({});
    await Blog.deleteMany({});
    await Education.deleteMany({});
    await Experience.deleteMany({});
  }

  await seedIfEmpty(Project, fallbackProjects);
  await seedIfEmpty(Skill, fallbackSkills);
  await seedIfEmpty(SocialLink, fallbackSocials);
  await seedIfEmpty(ResearchPaper, fallbackResearch);
  await seedIfEmpty(Achievement, fallbackAchievements);
  await seedIfEmpty(Blog, fallbackBlogs);
  await seedIfEmpty(Education, fallbackEducation);
  await seedIfEmpty(Experience, fallbackExperience);

  console.log("Seed complete.");
  process.exit(0);
}

async function seedIfEmpty(Model: any, data: any[]) {
  if ((await Model.countDocuments()) === 0) {
    await Model.insertMany(data);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
