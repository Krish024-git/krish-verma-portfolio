import Link from "next/link";
import { SocialLinks } from "@/components/social-links";

export function SiteFooter({ socials, settings }: { socials: any[]; settings?: any }) {
  return (
    <footer className="border-t border-border/70">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:px-6 md:grid-cols-[1fr_auto] lg:px-8">
        <div>
          <Link href="/" className="font-black">{settings?.title || "Krish"} <span className="text-gradient">{settings?.title ? "" : "Verma"}</span></Link>
          <p className="mt-3 max-w-xl text-sm leading-6 text-muted">
            {settings?.description || "Data Science, AI and Machine Learning learner exploring analytics, intelligent systems, IoT data, and research-driven projects."}
          </p>
        </div>
        <SocialLinks socials={socials} />
      </div>
    </footer>
  );
}
