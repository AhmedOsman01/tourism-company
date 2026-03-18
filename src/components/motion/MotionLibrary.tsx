// src/components/motion/MotionLibrary.tsx
"use client";

import { motion, AnimatePresence, useInView, useMotionValue } from "framer-motion";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { tokens } from "@/lib/tokens";

// 1. Page Transition
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 8, filter: "blur(8px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        exit={{ opacity: 0, y: -8, filter: "blur(8px)" }}
        transition={{ duration: 0.5, ease: tokens.motion.ease.out }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

// 2. Scroll Reveal
export function ScrollReveal({ children, delay = 0, y = 30 }: { children: React.ReactNode; delay?: number; y?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-15% 0px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y, filter: "blur(4px)" }}
      animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
      transition={{ 
        duration: 0.8, 
        delay, 
        ease: tokens.motion.ease.out,
        opacity: { duration: 0.5 }
      }}
    >
      {children}
    </motion.div>
  );
}

// 3. Staggered List Reveal
export const listContainerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

export const listItemVariants = {
  hidden: { opacity: 0, y: 30, filter: "blur(8px)" },
  visible: { 
    opacity: 1, 
    y: 0, 
    filter: "blur(0px)",
    transition: { type: "spring", stiffness: 100, damping: 20 } 
  },
} as const;

// 4. Interactive 3D Tilt Card
export function TiltCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const glare = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rotateX.set((py - 0.5) * -10);
    rotateY.set((px - 0.5) * 10);
    glare.set(px * 100);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    glare.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d", perspective: 1000 }}
      whileHover={{ scale: 1.02 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div 
        className="absolute inset-0 rounded-[inherit] pointer-events-none z-10"
        style={{ 
          background: `radial-gradient(circle at ${glare}% 50%, rgba(255,255,255,0.1), transparent 70%)` 
        }} 
      />
      {children}
    </motion.div>
  );
}

// 5. Animated Character Headline
export function AnimatedHeadline({ text, className }: { text: string; className?: string }) {
  const chars = text.split("");
  return (
    <h1 aria-label={text} className={className}>
      {chars.map((char, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={{ opacity: 0, y: "60%", filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ 
            delay: i * 0.02, 
            duration: 0.6, 
            ease: [0.34, 1.56, 0.64, 1.0] 
          }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </h1>
  );
}
