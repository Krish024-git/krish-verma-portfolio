"use client";

import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";

type MotionBackgroundProps = {
  backgroundVideoUrl?: string | null;
};

export function MotionBackground({ backgroundVideoUrl }: MotionBackgroundProps) {
  const x = useMotionValue(50);
  const y = useMotionValue(50);
  const smoothX = useSpring(x, { stiffness: 90, damping: 28 });
  const smoothY = useSpring(y, { stiffness: 90, damping: 28 });
  const background = useMotionTemplate`radial-gradient(520px circle at ${smoothX}% ${smoothY}%, rgba(16,185,129,.2), transparent 46%)`;
  const showVideo = Boolean(backgroundVideoUrl);

  useEffect(() => {
    function move(event: MouseEvent) {
      x.set((event.clientX / window.innerWidth) * 100);
      y.set((event.clientY / window.innerHeight) * 100);
    }
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);

  return (
    <>
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <motion.div
          className="absolute -inset-[35%] opacity-60 blur-3xl"
          style={{
            background:
              "conic-gradient(from 0deg at 50% 50%, rgba(16,185,129,0.18), rgba(14,165,233,0.14), rgba(245,158,11,0.18), rgba(16,185,129,0.18))"
          }}
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute -left-20 top-16 h-64 w-64 rounded-full bg-emerald-400/20 blur-3xl sm:h-80 sm:w-80"
          animate={{ x: [0, 38, 0], y: [0, -24, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute right-0 top-1/4 h-56 w-56 rounded-full bg-sky-400/18 blur-3xl sm:h-72 sm:w-72"
          animate={{ x: [0, -34, 0], y: [0, 20, 0], scale: [1, 1.08, 1] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
        />
        <motion.div
          className="absolute bottom-0 left-1/3 h-52 w-52 rounded-full bg-amber-300/16 blur-3xl sm:h-64 sm:w-64"
          animate={{ x: [0, 30, 0], y: [0, -18, 0], scale: [1, 1.06, 1] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 1.1 }}
        />
        <motion.div
          className="absolute -left-1/3 top-0 h-full w-2/3 bg-gradient-to-r from-transparent via-white/12 to-transparent"
          animate={{ x: ["-20%", "185%"] }}
          transition={{ duration: 8.5, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
      <motion.div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-0 ${showVideo ? "bg-black/55" : ""}`}
        style={{ background }}
      />
      {showVideo ? (
        <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="h-full w-full object-cover opacity-30"
            src={backgroundVideoUrl || undefined}
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(16,185,129,0.24),transparent_36%),radial-gradient(circle_at_bottom_right,rgba(56,189,248,0.22),transparent_34%)]" />
        </div>
      ) : null}
    </>
  );
}
