"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";

// Function buat bikin posisi acak
const generateSparkles = (count: number) => {
  return Array.from({ length: count }).map(() => ({
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 2 + 1,
    duration: Math.random() * 1 + 0.5,
    delay: Math.random() * 0.5,
  }));
};

export default function Sparkles({ count = 20 }: { count?: number }) {
  const sparkles = useMemo(() => generateSparkles(count), [count]);

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
      {sparkles.map((sparkle, idx) => (
        <motion.div
          key={idx}
          className="absolute rounded-full bg-white"
          style={{
            left: `${sparkle.x}%`,
            top: `${sparkle.y}%`,
            width: `${sparkle.size}px`,
            height: `${sparkle.size}px`,
          }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
          }}
          transition={{
            duration: sparkle.duration,
            delay: sparkle.delay,
            repeat: Infinity,
            repeatType: "loop",
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
