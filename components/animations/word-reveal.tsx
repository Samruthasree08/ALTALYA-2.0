"use client";

import { motion } from "framer-motion";

interface WordRevealProps {
  text: string;
  className?: string;
}

export default function WordReveal({
  text,
  className,
}: WordRevealProps) {
  const words = text.split(" ");

  return (
    <h1 className={className}>
      {words.map((word, index) => (
        <span
          key={index}
          style={{
            display: "inline-block",
            overflow: "hidden",
            marginRight: "0.25em",
          }}
        >
          <motion.span
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: index * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{
              display: "inline-block",
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}