"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Mail, Share2, X } from "lucide-react";
import { FaGithub, FaHackerrank, FaInstagram, FaLinkedin, FaTwitter, FaYoutube } from "react-icons/fa";
import { SiCodechef, SiGeeksforgeeks, SiLeetcode } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const iconMap: Record<string, any> = {
  linkedin: FaLinkedin,
  github: FaGithub,
  leetcode: SiLeetcode,
  codechef: SiCodechef,
  hackerrank: FaHackerrank,
  geeksforgeeks: SiGeeksforgeeks,
  twitter: FaTwitter,
  x: FaTwitter,
  instagram: FaInstagram,
  youtube: FaYoutube,
  email: Mail
};

function getIcon(platform = "", icon = "") {
  const key = (icon || platform).toLowerCase().replace(/[^a-z]/g, "");
  return iconMap[key] || Share2;
}

export function SocialLinks({ socials, className }: { socials: any[]; className?: string }) {
  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      {socials?.filter((s) => s.isVisible !== false).map((social) => {
        const Icon = getIcon(social.platform, social.icon);
        const isEmail = social.platform?.toLowerCase() === "email" || social.url?.startsWith("mailto:");
        return (
          <a
            key={`${social.platform}-${social.url}`}
            href={social.url}
            target={isEmail ? undefined : "_blank"}
            rel="noreferrer"
            title={social.username || social.platform}
            className="group relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background/70 transition duration-300 hover:-translate-y-1 hover:border-primary hover:text-primary"
          >
            <Icon className="h-5 w-5" />
            <span className="pointer-events-none absolute -top-10 scale-95 rounded-md bg-foreground px-2 py-1 text-xs text-background opacity-0 transition group-hover:scale-100 group-hover:opacity-100">
              {social.platform}
            </span>
          </a>
        );
      })}
    </div>
  );
}

export function FloatingSocials({ socials }: { socials: any[] }) {
  const [open, setOpen] = useState(false);
  const visible = socials?.filter((s) => s.isVisible !== false) || [];

  if (visible.length === 0) return null;

  return (
    <aside className="fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 lg:block">
      <div
        className="relative"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
      >
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, x: 18, scale: 0.94 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 18, scale: 0.94 }}
              transition={{ duration: 0.2 }}
              className="absolute right-14 top-1/2 w-48 -translate-y-1/2 rounded-lg border border-border bg-background/90 p-3 shadow-glow backdrop-blur-xl"
            >
              <p className="mb-3 px-1 text-xs font-bold uppercase tracking-[0.18em] text-muted">Connect</p>
              <div className="grid gap-2">
                {visible.map((social) => {
                  const Icon = getIcon(social.platform, social.icon);
                  const isEmail = social.platform?.toLowerCase() === "email" || social.url?.startsWith("mailto:");
                  return (
                    <a
                      key={`${social.platform}-${social.url}`}
                      href={social.url}
                      target={isEmail ? undefined : "_blank"}
                      rel="noreferrer"
                      className="flex items-center gap-3 rounded-md border border-transparent px-3 py-2 text-sm text-muted transition hover:border-primary/40 hover:bg-foreground/10 hover:text-foreground"
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      <span className="min-w-0 truncate">{social.platform}</span>
                    </a>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Close social links" : "Open social links"}
          className="group relative inline-flex h-12 w-12 items-center justify-center rounded-full border border-border bg-background/85 shadow-glow backdrop-blur-xl transition hover:-translate-y-1 hover:border-primary hover:text-primary"
        >
          <span className="absolute inset-0 rounded-full bg-primary/15 opacity-0 transition group-hover:opacity-100" />
          {open ? <X className="relative h-5 w-5" /> : <Share2 className="relative h-5 w-5" />}
        </button>
      </div>
    </aside>
  );
}

export function CopyEmail({ email }: { email: string }) {
  return (
    <Button
      variant="secondary"
      onClick={() => navigator.clipboard.writeText(email)}
      title="Copy email"
    >
      <Mail className="h-4 w-4" />
      Copy email
    </Button>
  );
}
