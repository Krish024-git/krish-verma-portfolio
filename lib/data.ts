import { connectDB } from "@/lib/db";
import { fallbackAchievements, fallbackBlogs, fallbackEducation, fallbackExperience, fallbackProfile, fallbackProjects, fallbackResearch, fallbackSkills, fallbackSocials } from "@/lib/fallback-data";
import { Achievement, Blog, Education, Experience, FooterSettings, NavigationItem, Profile, Project, ResearchPaper, SeoSettings, Skill, SocialLink, ThemeSettings } from "@/models";

async function safe<T>(query: () => Promise<T>, fallback: T): Promise<T> {
  const hasMongo = Boolean(process.env.MONGODB_URI?.trim());

  if (process.env.NODE_ENV === "production" && !hasMongo) {
    throw new Error("Missing MONGODB_URI in production.");
  }

  try {
    await connectDB();
    const data = await query();
    if (Array.isArray(data) && data.length === 0) return hasMongo ? data : fallback;
    return toPlain(data || fallback);
  } catch (error) {
    if (hasMongo || process.env.NODE_ENV === "production") {
      const reason = error instanceof Error ? error.message : "Unknown MongoDB error";
      throw new Error(`Unable to read portfolio data from MongoDB. ${reason}`);
    }
    return toPlain(fallback);
  }
}

function toPlain<T>(data: T): T {
  return JSON.parse(JSON.stringify(data));
}

export const getProfile = () => safe(() => Profile.findOne().lean(), fallbackProfile);
export const getProjects = () => safe(() => Project.find({ isVisible: true }).sort({ featured: -1, createdAt: -1 }).lean(), fallbackProjects);
export const getSkills = () => safe(() => Skill.find({ isVisible: true }).sort({ category: 1, level: -1 }).lean(), fallbackSkills);
export const getSocials = () => safe(() => SocialLink.find({ isVisible: true }).sort({ displayOrder: 1 }).lean(), fallbackSocials);
export const getResearch = () => safe(() => ResearchPaper.find({ isVisible: true }).sort({ createdAt: -1 }).lean(), fallbackResearch);
export const getAchievements = () => safe(() => Achievement.find({ isVisible: true }).sort({ createdAt: -1 }).lean(), fallbackAchievements);
export const getBlogs = () => safe(() => Blog.find({ isVisible: true }).sort({ createdAt: -1 }).lean(), fallbackBlogs);
export const getEducation = () => safe(() => Education.find({ isVisible: true }).sort({ createdAt: 1 }).lean(), fallbackEducation);
export const getExperience = () => safe(() => Experience.find({ isVisible: true }).sort({ createdAt: -1 }).lean(), fallbackExperience);
export const getNavigation = () => safe(() => NavigationItem.find({ isVisible: true }).sort({ displayOrder: 1, createdAt: 1 }).lean(), [
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Projects", href: "/#projects" },
  { label: "Research", href: "/#research" },
  { label: "Resume", href: "/resume" },
  { label: "Blog", href: "/#blog" },
  { label: "Contact", href: "/contact" }
]);
export const getFooter = () => safe(() => FooterSettings.findOne().lean(), {
  title: "Krish Verma",
  description: "Data Science, AI and Machine Learning learner exploring analytics, intelligent systems, IoT data, and research-driven projects."
});
export const getSeoSettings = () => safe(() => SeoSettings.findOne().lean(), null);
export const getThemeSettings = () => safe(() => ThemeSettings.findOne().lean(), null);
