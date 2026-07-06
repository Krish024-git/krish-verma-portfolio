import { Hero } from "@/components/hero";
import { Section } from "@/components/section";
import { Reveal } from "@/components/animated";
import { ProjectCard } from "@/components/project-card";
import { GitHubStats } from "@/components/github-stats";
import { Card } from "@/components/ui/card";
import { getAchievements, getBlogs, getProfile, getProjects, getResearch, getSkills, getSocials } from "@/lib/data";

export default async function HomePage() {
  const [profile, socials, projects, skills, research, achievements, blogs] = await Promise.all([
    getProfile(),
    getSocials(),
    getProjects(),
    getSkills(),
    getResearch(),
    getAchievements(),
    getBlogs()
  ]);

  const categories = groupBy(skills as any[], "category");
  const visibility = profile as any;

  return (
    <main>
      <Hero profile={profile} socials={socials as any[]} />
      <section className="mx-auto grid max-w-7xl gap-4 px-4 pb-8 sm:px-6 md:grid-cols-4 lg:px-8">
        {[
          ["01", "Resume Intelligence", "AI interview platform with scoring and feedback."],
          ["02", "IoT Prediction", "Flood-risk monitoring with sensors and ML."],
          ["03", "Analytics Dashboards", "Power BI views for practical decisions."],
          ["04", "API Products", "FastAPI, Flask, Next.js, and REST workflows."]
        ].map(([step, title, text]) => (
          <Card key={step} className="smooth-card">
            <p className="text-sm font-black text-accent">{step}</p>
            <h3 className="mt-3 font-bold">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
          </Card>
        ))}
      </section>
      {visibility.showAbout !== false && <Section id="about" eyebrow="About" title="A recruiter-friendly portfolio for Data Science, AI/ML, and research." description={(profile as any).summary}>
        <div className="grid gap-5 md:grid-cols-3">
          {["AI Interview Systems", "Data Analytics", "AI + IoT Prediction"].map((item, index) => (
            <Reveal key={item} delay={index * 0.08}>
              <Card><h3 className="font-bold">{item}</h3><p className="mt-2 text-sm leading-6 text-muted">CV-backed skills, real project links, dashboard thinking, and practical AI/ML implementation details presented clearly.</p></Card>
            </Reveal>
          ))}
        </div>
      </Section>}
      {visibility.showSkills !== false && <Section id="skills" eyebrow="Skills" title="Technical skill map" description="Skills are category-driven and editable from the admin dashboard.">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {Object.entries(categories).map(([category, items]) => (
            <Card key={category}>
              <h3 className="font-bold">{category}</h3>
              <div className="mt-5 space-y-4">
                {(items as any[]).map((skill) => (
                  <div key={skill.name}>
                    <div className="mb-2 flex justify-between text-sm"><span>{skill.name}</span><span className="text-muted">{skill.level}%</span></div>
                    <div className="h-2 rounded-full bg-foreground/10"><div className="h-2 rounded-full bg-gradient-to-r from-cyan-400 to-indigo-400" style={{ width: `${skill.level}%` }} /></div>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </Section>}
      {visibility.showProjects !== false && <Section id="projects" eyebrow="Projects" title="Featured project showcase" description="Dynamic cards with images, tech stacks, GitHub links, demos, tags, and research paper attachments.">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {(projects as any[]).slice(0, 3).map((project) => <ProjectCard key={project.slug || project.title} project={project} />)}
        </div>
      </Section>}
      <Section id="profiles" eyebrow="Coding Profiles" title="Engineering signal in one glance" description="GitHub profile cards and contribution-style integrations are ready for production deployment.">
        <GitHubStats />
      </Section>
      {visibility.showResearch !== false && <Section id="research" eyebrow="Research & Achievements" title="Academic work, certificates, and milestones">
        <div className="grid gap-5 lg:grid-cols-2">
          {[...(research as any[]), ...(achievements as any[])].slice(0, 4).map((item) => (
            <Card key={item.title}><p className="text-sm font-semibold text-accent">{item.conference || item.type || "Highlight"}</p><h3 className="mt-2 text-xl font-bold">{item.title}</h3><p className="mt-3 text-sm leading-6 text-muted">{item.abstract || item.description}</p></Card>
          ))}
        </div>
      </Section>}
      {visibility.showBlogs !== false && <Section id="blog" eyebrow="Writing" title="Latest articles">
        <div className="grid gap-5 md:grid-cols-2">
          {(blogs as any[]).slice(0, 2).map((blog) => <Card key={blog.slug}><p className="text-sm text-accent">{blog.category}</p><h3 className="mt-2 text-xl font-bold">{blog.title}</h3><p className="mt-3 text-sm leading-6 text-muted">{blog.excerpt}</p></Card>)}
        </div>
      </Section>}
    </main>
  );
}

function groupBy(items: any[], key: string) {
  return items.reduce<Record<string, any[]>>((acc, item) => {
    const group = item[key] || "Other";
    acc[group] = acc[group] || [];
    acc[group].push(item);
    return acc;
  }, {});
}
