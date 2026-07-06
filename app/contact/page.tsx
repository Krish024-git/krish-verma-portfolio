import { Mail } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { Section } from "@/components/section";
import { Card } from "@/components/ui/card";
import { CopyEmail, SocialLinks } from "@/components/social-links";
import { owner } from "@/lib/constants";
import { getSocials } from "@/lib/data";

export default async function ContactPage() {
  const socials = (await getSocials()) as any[];
  return (
    <main>
      <Section eyebrow="Contact" title="Let’s connect around data, AI, and research." description="Reach out for internships, collaborations, research conversations, AI/ML projects, or data science opportunities.">
        <div className="grid gap-6 lg:grid-cols-[.8fr_1.2fr]">
          <Card>
            <div className="flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-full bg-primary text-white"><Mail className="h-5 w-5" /></div>
              <div><p className="font-semibold">Email</p><p className="text-sm text-muted">{owner.email}</p></div>
            </div>
            <div className="mt-6 flex flex-wrap gap-3"><CopyEmail email={owner.email} /></div>
            <div className="mt-8"><SocialLinks socials={socials} /></div>
          </Card>
          <Card><ContactForm /></Card>
        </div>
      </Section>
    </main>
  );
}
