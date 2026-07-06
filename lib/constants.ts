export const owner = {
  name: "Krish Verma",
  title: "Data Science, AI & Machine Learning Developer",
  email: "krishverma7366@gmail.com",
  phone: "+91 94159-72204",
  location: "Phagwara, Punjab",
  summary:
    "MCA student at Lovely Professional University with hands-on projects in AI-powered interview preparation, IoT-based flood monitoring, machine learning, analytics dashboards, FastAPI, React.js, and Power BI.",
  githubUsername: "Krish024-git",
  leetcodeUsername: "krishverma"
};

export const collections = [
  "profile",
  "projects",
  "blogs",
  "skills",
  "achievements",
  "certificates",
  "education",
  "experience",
  "researchPapers",
  "socialLinks",
  "messages",
  "services",
  "testimonials",
  "seoSettings",
  "themeSettings",
  "navigation",
  "footer",
  "media"
] as const;

export type CollectionName = (typeof collections)[number];
