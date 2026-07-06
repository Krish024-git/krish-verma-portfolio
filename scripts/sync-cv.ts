import dotenv from "dotenv";
import { connectDB } from "@/lib/db";
import { fallbackAchievements, fallbackEducation, fallbackProfile, fallbackProjects, fallbackSkills, fallbackSocials } from "@/lib/fallback-data";
import { Achievement, Certificate, Education, NavigationItem, Profile, Project, Skill, SocialLink } from "@/models";

dotenv.config({ path: ".env.local" });

const certificates = [
  {
    title: "Data Science & Artificial Intelligence Program",
    issuer: "Intellipaat in collaboration with IIT Roorkee iHub",
    date: "Jun 2025 - Aug 2026",
    isVisible: true,
    displayOrder: 1
  },
  {
    title: "Microsoft SQL Certificate",
    issuer: "Intellipaat in collaboration with IIT Roorkee iHub",
    date: "Jun 2025 - Jul 2025",
    isVisible: true,
    displayOrder: 2
  },
  {
    title: "Python Visualization",
    issuer: "Intellipaat in collaboration with IIT Roorkee iHub",
    date: "Aug 2025 - Jan 2026",
    isVisible: true,
    displayOrder: 3
  }
];

const navigation = [
  { label: "About", href: "/#about", displayOrder: 1, isVisible: true },
  { label: "Skills", href: "/#skills", displayOrder: 2, isVisible: true },
  { label: "Projects", href: "/#projects", displayOrder: 3, isVisible: true },
  { label: "Research", href: "/#research", displayOrder: 4, isVisible: true },
  { label: "Resume", href: "/resume", displayOrder: 5, isVisible: true },
  { label: "Blog", href: "/#blog", displayOrder: 6, isVisible: true },
  { label: "Contact", href: "/contact", displayOrder: 7, isVisible: true }
];

async function main() {
  await connectDB();

  await Profile.findOneAndUpdate({}, fallbackProfile, { upsert: true, returnDocument: "after", runValidators: true });

  for (const project of fallbackProjects) {
    await Project.findOneAndUpdate({ slug: project.slug }, project, { upsert: true, returnDocument: "after", runValidators: true });
  }

  for (const skill of fallbackSkills) {
    await Skill.findOneAndUpdate({ name: skill.name, category: skill.category }, skill, { upsert: true, returnDocument: "after", runValidators: true });
  }

  for (const item of fallbackEducation) {
    await Education.findOneAndUpdate({ institution: item.institution, degree: item.degree }, item, { upsert: true, returnDocument: "after", runValidators: true });
  }

  for (const item of fallbackAchievements) {
    await Achievement.findOneAndUpdate({ title: item.title }, item, { upsert: true, returnDocument: "after", runValidators: true });
  }

  for (const certificate of certificates) {
    await Certificate.findOneAndUpdate({ title: certificate.title }, certificate, { upsert: true, returnDocument: "after", runValidators: true });
  }

  for (const social of fallbackSocials) {
    await SocialLink.findOneAndUpdate({ platform: social.platform }, social, { upsert: true, returnDocument: "after", runValidators: true });
  }

  for (const item of navigation) {
    await NavigationItem.findOneAndUpdate({ label: item.label }, item, { upsert: true, returnDocument: "after", runValidators: true });
  }

  console.log("CV portfolio data synced.");
  process.exit(0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
