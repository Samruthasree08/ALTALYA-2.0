"use client";

import Tilt from "react-parallax-tilt";

interface Props {
  children: React.ReactNode;
  className?: string;
}

export default function TiltCard({ children, className = "" }: Props) {
  return (
    <Tilt
      tiltMaxAngleX={8}
      tiltMaxAngleY={8}
      glareEnable={false}
      scale={1.02}
      transitionSpeed={600}
      className={`tilt-card ${className}`}
    >
      {children}
    </Tilt>
  );
}