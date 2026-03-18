// src/components/motion/AmbientBackground.tsx
"use client";

import { motion } from "framer-motion";

export function AmbientBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden="true">
      {/* Golden Orb - Top Left */}
      <motion.div
        className="absolute rounded-full blur-[120px] bg-brand-primary/10"
        style={{ width: "40vw", height: "40vw", left: "10%", top: "10%" }}
        animate={{ 
          x: [0, 50, -30, 0], 
          y: [0, -40, 60, 0],
          scale: [1, 1.1, 0.9, 1] 
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />
      
      {/* Nile Navy Orb - Bottom Right */}
      <motion.div
        className="absolute rounded-full blur-[150px] bg-brand-secondary/15"
        style={{ width: "50vw", height: "50vw", right: "5%", bottom: "5%" }}
        animate={{ 
          x: [0, -60, 40, 0], 
          y: [0, 50, -30, 0],
          scale: [1, 1.2, 1, 1] 
        }}
        transition={{ duration: 20, delay: 2, repeat: Infinity, ease: "easeInOut" }}
      />
      
      {/* Amber Orb - Center Left */}
      <motion.div
        className="absolute rounded-full blur-[100px] bg-brand-accent/5"
        style={{ width: "30vw", height: "30vw", left: "30%", top: "50%" }}
        animate={{ 
          x: [0, 40, -20, 0], 
          y: [0, 30, -50, 0] 
        }}
        transition={{ duration: 18, delay: 5, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
