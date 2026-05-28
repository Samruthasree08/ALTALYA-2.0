"use client";

import CountUp from "react-countup";
import { motion } from "framer-motion";

interface StatCounterProps {
  end: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
}

export default function StatCounter({
  end,
  suffix = "",
  prefix = "",
  decimals = 0,
}: StatCounterProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <CountUp
        start={0}
        end={end}
        duration={1.2}
        decimals={decimals}
        prefix={prefix}
        suffix={suffix}
        enableScrollSpy
        scrollSpyOnce
      />
    </motion.div>
  );
}