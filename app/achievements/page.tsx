import { Section } from "@/components/section";
import { Card } from "@/components/ui/card";
import { getAchievements } from "@/lib/data";

export default async function AchievementsPage() {
  const achievements = (await getAchievements()) as any[];
  return (
    <main>
      <Section eyebrow="Achievements" title="Certificates, hackathons, research, and awards">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {achievements.map((item) => <Card key={item.title}><p className="text-sm font-semibold text-accent">{item.type}</p><h3 className="mt-2 text-xl font-bold">{item.title}</h3><p className="mt-3 text-sm leading-6 text-muted">{item.description}</p></Card>)}
        </div>
      </Section>
    </main>
  );
}
