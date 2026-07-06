import { Section } from "@/components/section";
import { Card } from "@/components/ui/card";
import { getEducation, getExperience, getProfile } from "@/lib/data";

export default async function AboutPage() {
  const [profile, education, experience] = await Promise.all([getProfile(), getEducation(), getExperience()]) as any[];
  return (
    <main>
      <Section eyebrow="About" title="Data Science, AI/ML learner, and research-focused student." description={profile.summary}>
        <div className="grid gap-5 lg:grid-cols-[.8fr_1.2fr]">
          <Card>
            <h3 className="text-xl font-bold">Education</h3>
            <div className="mt-5 space-y-5 border-l border-border pl-5">
              {education.map((item: any) => <div key={item.institution}><p className="font-semibold">{item.degree}</p><p className="text-sm text-muted">{item.institution} | {item.period}</p></div>)}
            </div>
          </Card>
          <Card>
            <h3 className="text-xl font-bold">Career Direction</h3>
            <p className="mt-4 leading-7 text-muted">
              I am focused on Data Science, Artificial Intelligence, Machine Learning, analytics, IoT data use cases, and research-oriented problem solving. This portfolio is designed to evolve with my projects, research papers, achievements, certificates, and learning journey.
            </p>
            <div className="mt-5 space-y-4">
              {experience.map((item: any) => <div key={item.company} className="rounded-lg border border-border p-4"><p className="font-semibold">{item.role}</p><p className="text-sm text-muted">{item.company} | {item.period}</p></div>)}
            </div>
          </Card>
        </div>
      </Section>
    </main>
  );
}
