"use client";

import { motion } from "framer-motion";

export default function WorldLine() {
  return (
    <motion.div
      className="timeline-line"
      initial={{
        scaleX: 0,
        opacity: 0,
      }}
      whileInView={{
        scaleX: 1,
        opacity: 1,
      }}
      viewport={{
        once: true,
        amount: 0.4,
      }}
      transition={{
        duration: 1.4,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{
        originX: 0,
      }}
    />
  );
}