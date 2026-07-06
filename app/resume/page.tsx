import type { Metadata } from "next";
import { Mail, MapPin, Phone, Sparkles } from "lucide-react";
import { ResumeActions } from "@/components/resume-actions";
import { Section } from "@/components/section";
import { Card } from "@/components/ui/card";
import { owner } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Resume",
  description: "ATS-friendly resume of Krish Verma for Data Science, AI and Machine Learning opportunities."
};

const skills = [
  "Python",
  "SQL",
  "Java",
  "C++",
  "JavaScript",
  "Power BI",
  "MS Excel",
  "EDA",
  "Deep Learning",
  "Predictive Modeling",
  "Pandas",
  "NumPy",
  "Scikit-learn",
  "TensorFlow",
  "Generative AI",
  "FastAPI",
  "React.js",
  "REST APIs",
  "Git",
  "GitHub",
  "MySQL"
];

const projects = [
  {
    title: "AI-Based Flood Monitoring and Prediction System using IoT",
    meta: "Capstone | Mar - May 2026",
    description: "IoT-enabled flood monitoring system using sensor and environmental data for real-time flood-risk assessment.",
    points: [
      "Developed RESTful APIs using FastAPI for data acquisition, processing, and integration.",
      "Applied machine learning concepts for flood-risk prediction and monitoring workflows.",
      "Designed Power BI dashboards to visualize sensor data, monitor flood risk, and support real-time decision-making.",
      "Tech Stack: Python, FastAPI, React.js, Machine Learning, NodeMCU, IoT."
    ]
  },
  {
    title: "InterviewAI - AI-Powered Interview Preparation Platform",
    meta: "May - Jun 2026",
    description: "AI-driven interview preparation platform with personalized mock interviews, resume analysis, scoring, and feedback.",
    points: [
      "Implemented resume analysis and intelligent question generation based on candidate profiles and competencies.",
      "Integrated AI-powered answer evaluation, scoring, and feedback mechanisms to improve interview readiness.",
      "Designed analytics dashboards for performance tracking, skill-gap identification, and career development insights.",
      "Tech Stack: Next.js, TypeScript, Node.js, Python, Flask, OpenRouter AI."
    ]
  }
];

const certificates = [
  {
    title: "Data Science & Artificial Intelligence Program",
    meta: "Intellipaat & IIT Roorkee iHub | Jun 2025 - Aug 2026",
    points: [
      "Hands-on experience in Python, MySQL, Machine Learning, Deep Learning, Power BI, MS Excel, and Generative AI.",
      "Worked on real-world projects involving preprocessing, feature engineering, model development, and evaluation."
    ]
  },
  {
    title: "Microsoft SQL Certificate",
    meta: "Intellipaat & IIT Roorkee iHub | Jun 2025 - Jul 2025",
    points: ["Covered database design, SQL queries, joins, subqueries, stored procedures, and relational database analytics."]
  },
  {
    title: "Python Visualization",
    meta: "Intellipaat & IIT Roorkee iHub | Aug 2025 - Jan 2026",
    points: ["Completed training in NumPy, Pandas, Matplotlib, Seaborn, data cleaning, exploratory analysis, and insight generation."]
  }
];

export default function ResumePage() {
  return (
    <main>
      <Section eyebrow="Resume" title="ATS-friendly Data Science, AI & ML Resume" description="Use Save as PDF to export this page as a clean resume. Update the same profile and portfolio data anytime from the admin dashboard.">
        <div className="mb-6 flex justify-end">
          <ResumeActions email={owner.email} />
        </div>

        <article className="mx-auto max-w-5xl overflow-hidden rounded-lg border border-border bg-white text-slate-950 shadow-2xl dark:bg-slate-50">
          <div className="bg-slate-950 p-6 text-white sm:p-8">
            <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-cyan-300">Data Science | AI | Machine Learning | Analytics</p>
                <h1 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">{owner.name}</h1>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">
                  MCA student at Lovely Professional University with hands-on projects in AI-powered interview preparation, IoT-based flood monitoring, machine learning, FastAPI, React.js, Power BI dashboards, and data-driven analytics.
                </p>
              </div>
              <div className="grid gap-2 text-sm text-slate-300">
                <span className="inline-flex items-center gap-2"><Mail className="h-4 w-4" /> {owner.email}</span>
                <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4" /> Phagwara, Punjab</span>
                <span className="inline-flex items-center gap-2"><Phone className="h-4 w-4" /> {owner.phone}</span>
              </div>
            </div>
          </div>

          <div className="grid gap-0 lg:grid-cols-[.72fr_1.28fr]">
            <aside className="border-b border-slate-200 bg-slate-100 p-6 sm:p-8 lg:border-b-0 lg:border-r">
              <ResumeBlock title="Education">
                <div className="space-y-4">
                  <div>
                    <h3 className="font-bold">Master of Computer Applications</h3>
                    <p className="text-sm text-slate-600">Lovely Professional University | 2025 - 2027 | CGPA 7</p>
                  </div>
                  <div>
                    <h3 className="font-bold">Bachelor of Computer Applications</h3>
                    <p className="text-sm text-slate-600">Veer Bahadur Singh Purvanchal University | 2022 - 2025 | 72.67%</p>
                  </div>
                  <div>
                    <h3 className="font-bold">Higher Secondary</h3>
                    <p className="text-sm text-slate-600">M.S.V.M Secondary School | 12th: 58.71% | 10th: 61.84%</p>
                  </div>
                </div>
              </ResumeBlock>

              <ResumeBlock title="Core Skills">
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span key={skill} className="rounded-full border border-slate-300 bg-white px-3 py-1 text-xs font-semibold text-slate-700">{skill}</span>
                  ))}
                </div>
              </ResumeBlock>

              <ResumeBlock title="Profiles">
                <div className="space-y-2 text-sm text-slate-700">
                  <p>LinkedIn: linkedin.com/in/krish-verma-07962a264</p>
                  <p>GitHub: github.com/Krish024-git</p>
                </div>
              </ResumeBlock>
            </aside>

            <section className="p-6 sm:p-8">
              <ResumeBlock title="Professional Summary">
                <p className="leading-7 text-slate-700">
                  Data Science and AI/ML learner with a computer applications background and practical experience building AI applications, REST APIs, analytics dashboards, and machine learning workflows. Comfortable with Python, SQL, Power BI, FastAPI, React.js, and modern AI tools for extracting insights and building applied solutions.
                </p>
              </ResumeBlock>

              <ResumeBlock title="Projects">
                <div className="space-y-6">
                  {projects.map((project) => (
                    <div key={project.title}>
                      <h3 className="text-lg font-black">{project.title}</h3>
                      <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">{project.meta}</p>
                      <p className="mt-1 text-sm leading-6 text-slate-700">{project.description}</p>
                      <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-700">
                        {project.points.map((point) => <li key={point}>{point}</li>)}
                      </ul>
                    </div>
                  ))}
                </div>
              </ResumeBlock>

              <ResumeBlock title="Certificates">
                <div className="space-y-5">
                  {certificates.map((certificate) => (
                    <div key={certificate.title}>
                      <h3 className="font-black">{certificate.title}</h3>
                      <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">{certificate.meta}</p>
                      <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-700">
                        {certificate.points.map((point) => <li key={point}>{point}</li>)}
                      </ul>
                    </div>
                  ))}
                </div>
              </ResumeBlock>

              <ResumeBlock title="Co-curricular Activities">
                <ul className="list-disc space-y-1 pl-5 text-sm text-slate-700">
                  <li>Participated in 24hr Infernoverse Hackathon at LPU | Oct 2025</li>
                  <li>Participated in Algo-N-Hunt Tech Fest at LPU | Nov 2025</li>
                </ul>
              </ResumeBlock>
            </section>
          </div>
        </article>

        <div className="no-print mt-10 grid gap-5 md:grid-cols-3">
          {["Print-ready layout", "ATS-friendly wording", "AI/ML focused positioning"].map((item) => (
            <Card key={item} className="text-center">
              <Sparkles className="mx-auto h-5 w-5 text-accent" />
              <p className="mt-3 font-bold">{item}</p>
            </Card>
          ))}
        </div>
      </Section>
    </main>
  );
}

function ResumeBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-8 last:mb-0">
      <h2 className="mb-4 border-b border-slate-300 pb-2 text-sm font-black uppercase tracking-[0.2em] text-slate-900">{title}</h2>
      {children}
    </section>
  );
}
