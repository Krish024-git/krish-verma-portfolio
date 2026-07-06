import { owner } from "@/lib/constants";

export const fallbackProfile = {
  name: owner.name,
  title: owner.title,
  email: owner.email,
  resumeUrl: "/resume.pdf",
  heroTagline: "Building AI, data analytics, and IoT-backed products with Python, FastAPI, React, Power BI, and machine learning.",
  backgroundVideoUrl: "",
  summary: owner.summary,
  sections: {
    about: true,
    skills: true,
    projects: true,
    research: true,
    achievements: true,
    blogs: true,
    testimonials: true,
    contact: true
  },
  showAbout: true,
  showSkills: true,
  showProjects: true,
  showResearch: true,
  showAchievements: true,
  showBlogs: true,
  showContact: true,
  stats: [
    { label: "AI/ML Projects", value: "2+" },
    { label: "Certifications", value: "3" },
    { label: "MCA CGPA", value: "7" },
    { label: "Hackathons", value: "2" }
  ]
};

export const fallbackProjects = [
  {
    title: "AI-Based Flood Monitoring and Prediction System using IoT",
    slug: "ai-flood-monitoring-prediction-iot",
    description:
      "Capstone project engineered around IoT-enabled flood monitoring, sensor/environmental data, real-time risk assessment, FastAPI services, machine learning, and Power BI dashboards.",
    content:
      "Built an IoT-enabled flood monitoring system that uses sensor and environmental data for real-time risk assessment. Developed RESTful APIs with FastAPI for data acquisition, processing, and integration, applied machine learning for prediction workflows, and designed Power BI dashboards to monitor flood risk and support decision-making.",
    category: "AI + IoT Capstone",
    tags: ["IoT", "Machine Learning", "FastAPI", "Power BI", "Flood Prediction"],
    techStack: ["Python", "FastAPI", "React.js", "Machine Learning", "NodeMCU", "IoT", "Power BI"],
    image: "/project-flood.svg",
    githubUrl: "https://github.com/Krish024-git/ai-flood-monitoring-system-using-IoT.git",
    liveUrl: "",
    paperUrl: "",
    featured: true,
    displayOrder: 1,
    isVisible: true
  },
  {
    title: "InterviewAI",
    slug: "interviewai-ai-powered-interview-preparation-platform",
    description:
      "AI-powered interview preparation platform with resume analysis, personalized mock interviews, intelligent question generation, scoring, feedback, and performance analytics.",
    content:
      "Developed an AI-driven interview preparation platform featuring personalized mock interviews and skill assessment. Implemented resume analysis and intelligent question generation based on candidate profiles, integrated answer evaluation, scoring, and feedback, and designed analytics dashboards for performance tracking and skill-gap identification.",
    category: "AI Platform",
    tags: ["AI", "Resume Analysis", "Mock Interviews", "OpenRouter AI", "Analytics"],
    techStack: ["Next.js", "TypeScript", "Node.js", "Python", "Flask", "OpenRouter AI"],
    image: "/project-study.svg",
    githubUrl: "https://github.com/Krish024-git/resume-intelligence-interviewer.git",
    liveUrl: "",
    videoUrl: "",
    featured: true,
    displayOrder: 2,
    isVisible: true
  },
  {
    title: "Hostel Management System",
    slug: "hostel-management-system",
    description: "Management dataset and analytics-oriented project for understanding hostel records, occupancy, complaints, and operational patterns.",
    category: "Data Analytics",
    techStack: ["Python", "Pandas", "Data Cleaning", "Dashboards"],
    image: "/project-hostel.svg",
    githubUrl: "https://github.com/Krish024-git",
    liveUrl: "",
    featured: false,
    displayOrder: 3,
    isVisible: true
  }
];

export const fallbackSkills = [
  { name: "Python", category: "Programming Languages", level: 88, displayOrder: 1, isVisible: true },
  { name: "SQL", category: "Programming Languages", level: 82, displayOrder: 2, isVisible: true },
  { name: "Java", category: "Programming Languages", level: 70, displayOrder: 3, isVisible: true },
  { name: "C++", category: "Programming Languages", level: 68, displayOrder: 4, isVisible: true },
  { name: "JavaScript", category: "Programming Languages", level: 76, displayOrder: 5, isVisible: true },
  { name: "Power BI", category: "Data Analytics & BI", level: 82, displayOrder: 6, isVisible: true },
  { name: "MS Excel", category: "Data Analytics & BI", level: 80, displayOrder: 7, isVisible: true },
  { name: "EDA", category: "Data Analytics & BI", level: 82, displayOrder: 8, isVisible: true },
  { name: "Machine Learning", category: "Machine Learning & AI", level: 80, displayOrder: 9, isVisible: true },
  { name: "Deep Learning", category: "Machine Learning & AI", level: 72, displayOrder: 10, isVisible: true },
  { name: "Predictive Modeling", category: "Machine Learning & AI", level: 76, displayOrder: 11, isVisible: true },
  { name: "Pandas", category: "Machine Learning & AI", level: 84, displayOrder: 12, isVisible: true },
  { name: "NumPy", category: "Machine Learning & AI", level: 82, displayOrder: 13, isVisible: true },
  { name: "Scikit-learn", category: "Machine Learning & AI", level: 78, displayOrder: 14, isVisible: true },
  { name: "TensorFlow", category: "Machine Learning & AI", level: 70, displayOrder: 15, isVisible: true },
  { name: "Generative AI", category: "Machine Learning & AI", level: 76, displayOrder: 16, isVisible: true },
  { name: "FastAPI", category: "Development & Tools", level: 78, displayOrder: 17, isVisible: true },
  { name: "React.js", category: "Development & Tools", level: 76, displayOrder: 18, isVisible: true },
  { name: "REST APIs", category: "Development & Tools", level: 80, displayOrder: 19, isVisible: true },
  { name: "Git & GitHub", category: "Development & Tools", level: 78, displayOrder: 20, isVisible: true },
  { name: "MySQL", category: "Development & Tools", level: 78, displayOrder: 21, isVisible: true }
];

export const fallbackSocials = [
  {
    platform: "LinkedIn",
    username: "krish-verma",
    url: "https://www.linkedin.com/in/krish-verma-07962a264",
    icon: "linkedin",
    displayOrder: 1,
    isVisible: true
  },
  {
    platform: "GitHub",
    username: "Krish024-git",
    url: "https://github.com/Krish024-git",
    icon: "github",
    displayOrder: 2,
    isVisible: true
  },
  {
    platform: "Email",
    username: owner.email,
    url: `mailto:${owner.email}`,
    icon: "email",
    displayOrder: 3,
    isVisible: true
  }
];

export const fallbackResearch = [
  {
    title: "AI-Based Flood Monitoring and Prediction System using IoT",
    abstract: "Capstone project focused on flood-risk prediction using IoT telemetry, FastAPI data pipelines, machine learning, and Power BI dashboards.",
    authors: ["Krish Verma"],
    conference: "Capstone Project | Mar - May 2026",
    paperUrl: "",
    tags: ["IoT", "Machine Learning", "FastAPI", "Power BI"],
    isVisible: true
  }
];

export const fallbackAchievements = [
  { title: "24hr Infernoverse Hackathon", type: "Hackathon", description: "Participated in the 24-hour Infernoverse Hackathon at LPU.", date: "Oct 2025", displayOrder: 1, isVisible: true },
  { title: "Algo-N-Hunt Tech Fest", type: "Tech Fest", description: "Participated in Algo-N-Hunt Tech Fest at LPU.", date: "Nov 2025", displayOrder: 2, isVisible: true },
  { title: "AI Flood Monitoring Capstone", type: "Project", description: "Built an IoT and ML-based flood monitoring and prediction system with dashboards.", date: "Mar - May 2026", displayOrder: 3, isVisible: true },
  { title: "InterviewAI Platform", type: "Project", description: "Built an AI-powered interview preparation platform with resume analysis and feedback.", date: "May - Jun 2026", displayOrder: 4, isVisible: true }
];

export const fallbackBlogs = [
  {
    title: "Building AI Projects from Resume to Real Portfolio",
    slug: "building-ai-projects-from-resume-to-real-portfolio",
    excerpt: "How InterviewAI and AI-based flood monitoring show practical skills across AI, APIs, analytics, and product thinking.",
    content: "Write your full article from the admin dashboard using Markdown.",
    tags: ["AI", "Machine Learning", "FastAPI", "Next.js", "Power BI"],
    category: "Portfolio",
    isVisible: true
  }
];

export const fallbackEducation = [
  { institution: "Lovely Professional University", degree: "Master of Computer Applications - CGPA 7", period: "2025 - 2027", description: "Focused on data science, AI/ML, analytics, and computer applications.", displayOrder: 1, isVisible: true },
  { institution: "Veer Bahadur Singh Purvanchal University", degree: "Bachelor of Computer Applications - 72.67%", period: "2022 - 2025", description: "Built core foundations in computer applications, programming, and software development.", displayOrder: 2, isVisible: true },
  { institution: "M.S.V.M Secondary School", degree: "12th - 58.71%", period: "2021 - 2022", description: "Ghazipur City, Uttar Pradesh.", displayOrder: 3, isVisible: true },
  { institution: "M.S.V.M Secondary School", degree: "10th - 61.84%", period: "2020 - 2021", description: "Ghazipur City, Uttar Pradesh.", displayOrder: 4, isVisible: true }
];

export const fallbackExperience = [
  { company: "Independent Projects", role: "Data Science & AI/ML Learner", period: "Ongoing", description: "Working on AI/ML concepts, data analysis projects, IoT data use cases, research writing, and applied analytics.", isVisible: true }
];
