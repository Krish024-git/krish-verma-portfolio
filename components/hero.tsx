"use client";

import Link from "next/link";
import { Download, Play, Send, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { SocialLinks } from "@/components/social-links";
import { Magnetic } from "@/components/animated";

export function Hero({ profile, socials }: { profile: any; socials: any[] }) {
  const profileHighlights = ["MCA Student at LPU", "BCA from VBSPU Jaunpur", "Learning Data Science"];

  return (
    <section id="home" className="relative overflow-hidden">
      <div className="absolute inset-0 aurora animate-aurora" />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -left-20 h-52 w-52 rounded-full bg-cyan-400/20 blur-3xl sm:h-72 sm:w-72"
        animate={{ y: [0, -18, 0], x: [0, 10, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-24 h-44 w-44 rounded-full bg-fuchsia-400/20 blur-3xl sm:h-64 sm:w-64"
        animate={{ y: [0, 16, 0], x: [0, -12, 0], scale: [1, 1.06, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
      />
      <div className="relative mx-auto grid min-h-[calc(100vh-68px)] max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_.9fr] lg:px-8">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-5 flex flex-wrap items-center gap-2 rounded-2xl border border-border bg-background/70 p-2 backdrop-blur sm:inline-flex"
          >
            {profileHighlights.map((item, index) => (
              <motion.span
                key={item}
                initial={{ opacity: 0, y: 8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.1 + index * 0.08, duration: 0.35 }}
                className="rounded-full border border-border/80 bg-background px-3 py-1 text-xs font-medium text-muted sm:text-sm"
              >
                {item}
              </motion.span>
            ))}
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }} className="text-4xl font-black leading-tight tracking-tight sm:text-6xl lg:text-7xl">
            {profile.name}
            <span className="block text-gradient">{profile.title}</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16 }} className="mt-6 max-w-2xl text-lg leading-8 text-muted">
            {profile.heroTagline || profile.summary}
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.24 }} className="mt-8 flex flex-wrap gap-3">
            <Magnetic>
              <Link href="/projects"><Button><Send className="h-4 w-4" /> View projects</Button></Link>
            </Magnetic>
            <Magnetic>
              <Link href="/resume"><Button variant="secondary"><Download className="h-4 w-4" /> Resume</Button></Link>
            </Magnetic>
          </motion.div>
          <div className="mt-8">
            <SocialLinks socials={socials} />
          </div>
        </div>
        <motion.div initial={{ opacity: 0, y: 24, rotateX: 8 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ delay: 0.18 }} className="relative">
          <div className="glass rounded-lg p-4 shadow-glow">
            <div className="rounded-lg border border-border bg-slate-950 p-3">
              <div className="mb-3 flex items-center justify-between">
                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
                </div>
                <span className="text-xs text-slate-400">portfolio.ai/live</span>
              </div>
              <div className="overflow-hidden rounded-md border border-white/10 bg-slate-900">
                <div className="grid gap-0 md:grid-cols-[1.1fr_.9fr]">
                  <div className="p-5">
                    <p className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 px-3 py-1 text-xs text-cyan-200"><Sparkles className="h-3 w-3" /> AI Portfolio Studio</p>
                    <h3 className="mt-5 text-2xl font-black text-white">InterviewAI + Flood Prediction</h3>
                    <p className="mt-3 text-sm leading-6 text-slate-300">Resume analysis, mock interview intelligence, IoT flood-risk prediction, FastAPI pipelines, and Power BI dashboards.</p>
                    <div className="mt-5 grid grid-cols-2 gap-3 text-xs text-slate-300">
                      {["Next.js", "FastAPI", "ML", "Power BI"].map((item) => <span key={item} className="rounded-md border border-white/10 bg-white/5 px-3 py-2">{item}</span>)}
                    </div>
                  </div>
                  <div className="border-t border-white/10 bg-gradient-to-br from-cyan-400/15 via-indigo-400/10 to-fuchsia-400/15 p-5 md:border-l md:border-t-0">
                    <div className="rounded-md border border-white/10 bg-black/30 p-4">
                      <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-white"><Play className="h-4 w-4 text-cyan-300" /> Project Demo</div>
                      <div className="space-y-3">
                        {[78, 64, 88, 52].map((width, index) => (
                          <div key={width} className="h-2 rounded-full bg-white/10">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${width}%` }}
                              transition={{ delay: 0.4 + index * 0.12, duration: 0.8 }}
                              className="h-2 rounded-full bg-cyan-300"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="mx-auto h-3 w-4/5 rounded-b-2xl bg-slate-800 shadow-2xl" />
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3">
            {(profile.stats || []).map((stat: any) => (
              <div key={stat.label} className="rounded-lg border border-border bg-background/60 p-4">
                <p className="text-2xl font-black">{stat.value}</p>
                <p className="text-xs text-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
