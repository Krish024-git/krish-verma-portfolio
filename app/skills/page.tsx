import { Section } from "@/components/section";
import { Card } from "@/components/ui/card";
import { getSkills } from "@/lib/data";

export default async function SkillsPage() {
  const skills = (await getSkills()) as any[];
  const categories = [...new Set(skills.map((skill) => skill.category))];
  return (
    <main>
      <Section eyebrow="Skills" title="Dynamic technical capability map" description="Every skill can be added, edited, reordered, hidden, or deleted from the admin dashboard.">
        <div className="grid gap-6 lg:grid-cols-2">
          {categories.map((category) => (
            <Card key={category}>
              <h3 className="text-xl font-bold">{category}</h3>
              <div className="mt-5 grid gap-4">
                {skills.filter((skill) => skill.category === category).map((skill) => (
                  <div key={skill.name} className="rounded-lg border border-border p-4">
                    <div className="flex justify-between"><span className="font-semibold">{skill.name}</span><span className="text-sm text-muted">{skill.level}%</span></div>
                    <div className="mt-3 h-2 rounded-full bg-foreground/10"><div className="h-2 rounded-full bg-gradient-to-r from-cyan-400 via-indigo-400 to-fuchsia-400" style={{ width: `${skill.level}%` }} /></div>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </Section>
    </main>
  );
}
