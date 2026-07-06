import { Download } from "lucide-react";
import { Section } from "@/components/section";
import { Card } from "@/components/ui/card";
import { getResearch } from "@/lib/data";

export default async function ResearchPage() {
  const papers = (await getResearch()) as any[];
  return (
    <main>
      <Section eyebrow="Research" title="Publications and conference papers">
        <div className="grid gap-5">
          {papers.map((paper) => (
            <Card key={paper.title}>
              <p className="text-sm font-semibold text-accent">{paper.conference}</p>
              <h3 className="mt-2 text-2xl font-bold">{paper.title}</h3>
              <p className="mt-3 leading-7 text-muted">{paper.abstract}</p>
              {paper.paperUrl && <a href={paper.paperUrl} className="mt-5 inline-flex items-center gap-2 font-semibold text-primary" target="_blank"><Download className="h-4 w-4" /> Download paper</a>}
            </Card>
          ))}
        </div>
      </Section>
    </main>
  );
}
