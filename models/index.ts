import mongoose, { Schema } from "mongoose";

const opts = { timestamps: true };

const sectionVisibilitySchema = new Schema(
  {
    about: { type: Boolean, default: true },
    skills: { type: Boolean, default: true },
    projects: { type: Boolean, default: true },
    research: { type: Boolean, default: true },
    achievements: { type: Boolean, default: true },
    blogs: { type: Boolean, default: true },
    testimonials: { type: Boolean, default: true },
    contact: { type: Boolean, default: true }
  },
  { _id: false }
);

const profileSchema = new Schema(
  {
    name: { type: String, required: true },
    title: String,
    email: String,
    resumeUrl: String,
    heroTagline: String,
    backgroundVideoUrl: String,
    summary: String,
    avatarUrl: String,
    sections: { type: sectionVisibilitySchema, default: () => ({}) },
    showAbout: { type: Boolean, default: true },
    showSkills: { type: Boolean, default: true },
    showProjects: { type: Boolean, default: true },
    showResearch: { type: Boolean, default: true },
    showAchievements: { type: Boolean, default: true },
    showBlogs: { type: Boolean, default: true },
    showContact: { type: Boolean, default: true },
    stats: [{ label: String, value: String }]
  },
  opts
);

const userSchema = new Schema(
  {
    name: String,
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, default: "admin" }
  },
  opts
);

const projectSchema = new Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    description: String,
    content: String,
    category: String,
    tags: [String],
    techStack: [String],
    image: String,
    gallery: [String],
    videoUrl: String,
    githubUrl: String,
    liveUrl: String,
    paperUrl: String,
    featured: { type: Boolean, default: false },
    displayOrder: { type: Number, default: 99 },
    isVisible: { type: Boolean, default: true }
  },
  opts
);

const blogSchema = new Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    excerpt: String,
    content: String,
    coverImage: String,
    category: String,
    tags: [String],
    seoTitle: String,
    seoDescription: String,
    displayOrder: { type: Number, default: 99 },
    isVisible: { type: Boolean, default: true }
  },
  opts
);

const skillSchema = new Schema(
  {
    name: { type: String, required: true },
    category: { type: String, required: true },
    level: { type: Number, default: 70 },
    icon: String,
    displayOrder: { type: Number, default: 99 },
    isVisible: { type: Boolean, default: true }
  },
  opts
);

const achievementSchema = new Schema(
  {
    title: { type: String, required: true },
    type: String,
    description: String,
    image: String,
    link: String,
    date: String,
    displayOrder: { type: Number, default: 99 },
    isVisible: { type: Boolean, default: true }
  },
  opts
);

const certificateSchema = new Schema(
  {
    title: { type: String, required: true },
    issuer: String,
    credentialUrl: String,
    fileUrl: String,
    date: String,
    displayOrder: { type: Number, default: 99 },
    isVisible: { type: Boolean, default: true }
  },
  opts
);

const educationSchema = new Schema(
  {
    institution: { type: String, required: true },
    degree: String,
    period: String,
    description: String,
    displayOrder: { type: Number, default: 99 },
    isVisible: { type: Boolean, default: true }
  },
  opts
);

const experienceSchema = new Schema(
  {
    company: { type: String, required: true },
    role: String,
    period: String,
    description: String,
    displayOrder: { type: Number, default: 99 },
    isVisible: { type: Boolean, default: true }
  },
  opts
);

const researchPaperSchema = new Schema(
  {
    title: { type: String, required: true },
    abstract: String,
    authors: [String],
    conference: String,
    paperUrl: String,
    doiUrl: String,
    tags: [String],
    displayOrder: { type: Number, default: 99 },
    isVisible: { type: Boolean, default: true }
  },
  opts
);

const socialLinkSchema = new Schema(
  {
    platform: { type: String, required: true },
    url: { type: String, required: true },
    username: String,
    icon: String,
    customIconUrl: String,
    displayOrder: { type: Number, default: 99 },
    isVisible: { type: Boolean, default: true }
  },
  opts
);

const messageSchema = new Schema(
  {
    name: String,
    email: String,
    subject: String,
    message: String,
    status: { type: String, default: "new" }
  },
  opts
);

const activitySchema = new Schema(
  {
    action: String,
    collectionName: String,
    itemId: String,
    meta: Schema.Types.Mixed
  },
  opts
);

const serviceSchema = new Schema(
  {
    title: { type: String, required: true },
    description: String,
    icon: String,
    image: String,
    ctaLabel: String,
    ctaUrl: String,
    displayOrder: { type: Number, default: 99 },
    isVisible: { type: Boolean, default: true }
  },
  opts
);

const testimonialSchema = new Schema(
  {
    name: { type: String, required: true },
    role: String,
    company: String,
    quote: String,
    avatarUrl: String,
    rating: { type: Number, default: 5 },
    displayOrder: { type: Number, default: 99 },
    isVisible: { type: Boolean, default: true }
  },
  opts
);

const seoSettingsSchema = new Schema(
  {
    title: String,
    description: String,
    keywords: [String],
    ogImage: String,
    canonicalUrl: String,
    robots: { type: String, default: "index,follow" }
  },
  opts
);

const themeSettingsSchema = new Schema(
  {
    mode: { type: String, default: "dark" },
    primaryColor: String,
    accentColor: String,
    backgroundStyle: String,
    enableParticles: { type: Boolean, default: true },
    enableAnimations: { type: Boolean, default: true }
  },
  opts
);

const navigationSchema = new Schema(
  {
    label: { type: String, required: true },
    href: { type: String, required: true },
    displayOrder: { type: Number, default: 99 },
    isVisible: { type: Boolean, default: true }
  },
  opts
);

const footerSchema = new Schema(
  {
    title: String,
    description: String,
    copyright: String,
    links: [{ label: String, href: String }]
  },
  opts
);

const mediaSchema = new Schema(
  {
    title: { type: String, required: true },
    url: { type: String, required: true },
    type: String,
    alt: String,
    caption: String,
    cloudinaryPublicId: String,
    displayOrder: { type: Number, default: 99 },
    isVisible: { type: Boolean, default: true }
  },
  opts
);

export const Profile = mongoose.models.Profile || mongoose.model("Profile", profileSchema);
export const User = mongoose.models.User || mongoose.model("User", userSchema);
export const Project = mongoose.models.Project || mongoose.model("Project", projectSchema);
export const Blog = mongoose.models.Blog || mongoose.model("Blog", blogSchema);
export const Skill = mongoose.models.Skill || mongoose.model("Skill", skillSchema);
export const Achievement = mongoose.models.Achievement || mongoose.model("Achievement", achievementSchema);
export const Certificate = mongoose.models.Certificate || mongoose.model("Certificate", certificateSchema);
export const Education = mongoose.models.Education || mongoose.model("Education", educationSchema);
export const Experience = mongoose.models.Experience || mongoose.model("Experience", experienceSchema);
export const ResearchPaper = mongoose.models.ResearchPaper || mongoose.model("ResearchPaper", researchPaperSchema);
export const SocialLink = mongoose.models.SocialLink || mongoose.model("SocialLink", socialLinkSchema);
export const Message = mongoose.models.Message || mongoose.model("Message", messageSchema);
export const ActivityLog = mongoose.models.ActivityLog || mongoose.model("ActivityLog", activitySchema);
export const Service = mongoose.models.Service || mongoose.model("Service", serviceSchema);
export const Testimonial = mongoose.models.Testimonial || mongoose.model("Testimonial", testimonialSchema);
export const SeoSettings = mongoose.models.SeoSettings || mongoose.model("SeoSettings", seoSettingsSchema);
export const ThemeSettings = mongoose.models.ThemeSettings || mongoose.model("ThemeSettings", themeSettingsSchema);
export const NavigationItem = mongoose.models.NavigationItem || mongoose.model("NavigationItem", navigationSchema);
export const FooterSettings = mongoose.models.FooterSettings || mongoose.model("FooterSettings", footerSchema);
export const MediaAsset = mongoose.models.MediaAsset || mongoose.model("MediaAsset", mediaSchema);

export const modelMap = {
  profile: Profile,
  projects: Project,
  blogs: Blog,
  skills: Skill,
  achievements: Achievement,
  certificates: Certificate,
  education: Education,
  experience: Experience,
  researchPapers: ResearchPaper,
  socialLinks: SocialLink,
  messages: Message,
  services: Service,
  testimonials: Testimonial,
  seoSettings: SeoSettings,
  themeSettings: ThemeSettings,
  navigation: NavigationItem,
  footer: FooterSettings,
  media: MediaAsset
} as const;
