"use client";

import { type PointerEvent, type ReactNode } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

type CardProps = Omit<HTMLMotionProps<"div">, "onPointerMove" | "onPointerLeave" | "children"> & {
  children?: ReactNode;
};

export function Card({ className, children, ...props }: CardProps) {
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(50);

  const springX = useSpring(rotateX, { stiffness: 180, damping: 16, mass: 0.6 });
  const springY = useSpring(rotateY, { stiffness: 180, damping: 16, mass: 0.6 });
  const glareX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const glareY = useSpring(mouseY, { stiffness: 120, damping: 20 });

  const glare = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.2), transparent 48%)`;

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const px = x / rect.width;
    const py = y / rect.height;
    const tiltY = (px - 0.5) * 10;
    const tiltX = (0.5 - py) * 10;

    rotateX.set(tiltX);
    rotateY.set(tiltY);
    mouseX.set(px * 100);
    mouseY.set(py * 100);
  }

  function onPointerLeave() {
    rotateX.set(0);
    rotateY.set(0);
    mouseX.set(50);
    mouseY.set(50);
  }

  return (
    <motion.div
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      whileHover={{ y: -8, scale: 1.01 }}
      style={{
        rotateX: springX,
        rotateY: springY,
        transformStyle: "preserve-3d"
      }}
      className={cn("glass smooth-card card-3d rounded-lg p-5", className)}
      {...props}
    >
      <motion.div
        aria-hidden="true"
        className="card-3d-glare pointer-events-none absolute inset-0 rounded-lg opacity-0 transition-opacity duration-300"
        style={{ background: glare }}
      />
      <div className="relative z-10" style={{ transform: "translateZ(26px)" }}>
        {children}
      </div>
    </motion.div>
  );
}
