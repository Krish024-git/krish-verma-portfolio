"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";

const defaultLinks = [
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Projects", href: "/#projects" },
  { label: "Research", href: "/#research" },
  { label: "Resume", href: "/resume" },
  { label: "Blog", href: "/#blog" },
  { label: "Contact", href: "/contact" }
];

export function SiteHeader({ links = defaultLinks }: { links?: Array<[string, string]> | Array<{ label: string; href: string }> }) {
  const [open, setOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/75 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="text-base font-black tracking-tight">
          Krish <span className="text-gradient">Verma</span>
        </Link>
        <div className="hidden items-center gap-1 md:flex">
          {links.map((link) => {
            const label = Array.isArray(link) ? link[0] : link.label;
            const href = Array.isArray(link) ? link[1] : link.href;
            return (
            <Link key={href} href={href} className="rounded-full px-3 py-2 text-sm text-muted transition hover:bg-foreground/10 hover:text-foreground">
              {label}
            </Link>
          );})}
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" aria-label="Toggle theme" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} className="h-10 w-10 rounded-full p-0">
            <Sun className="hidden h-4 w-4 dark:block" />
            <Moon className="h-4 w-4 dark:hidden" />
          </Button>
          <Button variant="ghost" aria-label="Open menu" onClick={() => setOpen(!open)} className="h-10 w-10 rounded-full p-0 md:hidden">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </nav>
      {open && (
        <div className="border-t border-border bg-background p-4 md:hidden">
          <div className="grid gap-2">
            {links.map((link) => {
              const label = Array.isArray(link) ? link[0] : link.label;
              const href = Array.isArray(link) ? link[1] : link.href;
              return (
              <Link key={href} href={href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 text-sm hover:bg-foreground/10">
                {label}
              </Link>
            );})}
          </div>
        </div>
      )}
    </header>
  );
}
