"use client";

import Image from "next/image";

import Tilt from "react-parallax-tilt";

import { motion, useMotionValue, useSpring } from "framer-motion";

type TrainerCardProps = {
  trainer: {
    name: string;
    role: string;
    quote: string;
    image: string;
  };
};

export default function TrainerCard({
  trainer,
}: TrainerCardProps) {

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, {
    stiffness: 120,
    damping: 18,
  });

  const smoothY = useSpring(mouseY, {
    stiffness: 120,
    damping: 18,
  });

  function handleMouseMove(
    e: React.MouseEvent<HTMLDivElement>
  ) {
    const rect = e.currentTarget.getBoundingClientRect();

    const x =
      (e.clientX - rect.left - rect.width / 2) / 18;

    const y =
      (e.clientY - rect.top - rect.height / 2) / 18;

    mouseX.set(x);
    mouseY.set(y);
  }

  function handleMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 60,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{ once: true }}
      transition={{
        duration: 0.8,
      }}
      className="trainer-reveal-wrapper"
    >
      <Tilt
        tiltMaxAngleX={8}
        tiltMaxAngleY={8}
        glareEnable={true}
        glareMaxOpacity={0.12}
        scale={1.01}
        transitionSpeed={700}
        className="trainer-tilt-card"
      >
        <motion.div
          className="trainer-mini-card"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >

          {/* IMAGE REVEAL */}
          <motion.div
            className="trainer-avatar-wrapper"
            initial={{
              clipPath: "inset(100% 0 0 0)",
            }}
            whileInView={{
              clipPath: "inset(0% 0 0 0)",
            }}
            viewport={{ once: true }}
            transition={{
              duration: 1,
              ease: [0.22, 1, 0.36, 1],
            }}
          >

            {/* DEPTH BG */}
            <motion.div
              className="trainer-depth-bg"
              style={{
                x: smoothX,
                y: smoothY,
              }}
            />

            {/* PHOTO */}
            <motion.div
              style={{
                x: smoothX,
                y: smoothY,
              }}
              className="trainer-image-layer"
            >
              <Image
                src={trainer.image}
                alt={trainer.name}
                width={400}
                height={400}
                className="trainer-avatar"
                />
            </motion.div>

          </motion.div>

          <div className="trainer-mini-content">
            <h3 className="card-heading">
              {trainer.name}
            </h3>

            <p className="trainer-role">
              {trainer.role}
            </p>

            <p className="trainer-quote">
              "{trainer.quote}"
            </p>
          </div>

        </motion.div>
      </Tilt>
    </motion.div>
  );
}