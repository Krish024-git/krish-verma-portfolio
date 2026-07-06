import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ScrollProgress } from "@/components/scroll-progress";
import { FloatingSocials } from "@/components/social-links";
import { AIAssistant } from "@/components/ai-assistant";
import { MotionBackground } from "@/components/motion-background";
import { getFooter, getNavigation, getProfile, getSeoSettings, getSocials } from "@/lib/data";
import { absoluteUrl } from "@/lib/utils";

const geistSans = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSeoSettings() as any;
  const title = seo?.title || "Krish Verma | Data Science, AI & ML Enthusiast";
  const description = seo?.description || "Premium portfolio of Krish Verma, MCA student at LPU focused on Data Science, AI, Machine Learning, analytics, IoT data, and research.";

  return {
    metadataBase: new URL(absoluteUrl()),
    title: { default: title, template: "%s | Krish Verma" },
    description,
    keywords: seo?.keywords || ["Krish Verma", "Data Science", "AI", "Machine Learning", "ML", "IoT", "Analytics", "Research"],
    alternates: seo?.canonicalUrl ? { canonical: seo.canonicalUrl } : undefined,
    robots: seo?.robots || "index,follow",
    openGraph: {
      title,
      description,
      url: absoluteUrl(),
      siteName: "Krish Verma Portfolio",
      images: seo?.ogImage ? [seo.ogImage] : undefined,
      type: "website"
    }
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [socials, navigation, footer, profile] = await Promise.all([getSocials(), getNavigation(), getFooter(), getProfile()]);
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}>
        <Providers>
          <MotionBackground backgroundVideoUrl={(profile as any)?.backgroundVideoUrl} />
          <ScrollProgress />
          <SiteHeader links={(navigation as any[]).map((item) => ({ label: item.label, href: item.href }))} />
          <FloatingSocials socials={socials as any[]} />
          {children}
          <AIAssistant />
          <SiteFooter socials={socials as any[]} settings={footer} />
        </Providers>
      </body>
    </html>
  );
}
