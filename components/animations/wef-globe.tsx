"use client";

import { FaGlobeAmericas } from "react-icons/fa";
import { motion, useScroll, useTransform } from "framer-motion";

export default function WEFGlobe() {
  const { scrollY } = useScroll();

  const rotate = useTransform(
    scrollY,
    [0, 2000],
    [0, 360]
  );

  return (
    <motion.div
      style={{
        rotate,
      }}
      whileHover={{
        scale: 1.08,
      }}
      className="wef-globe"
    >
      <FaGlobeAmericas />
    </motion.div>
  );
}