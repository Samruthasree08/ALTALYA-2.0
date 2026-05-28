"use client";

import { useEffect, useRef } from "react";
import VanillaTilt from "vanilla-tilt";

interface Props {
  children: React.ReactNode;
  className?: string;
}

export default function TiltCard({
  children,
  className = "",
}: Props) {
  const tiltRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = tiltRef.current;

    if (!el) return;

    VanillaTilt.init(el, {
      max: 10,
      speed: 500,
      scale: 1.02,
      perspective: 1400,
      glare: false,
      gyroscope: false,
    });

    return () => {
      //@ts-ignore
      el.vanillaTilt?.destroy();
    };
  }, []);

  return (
    <div
      ref={tiltRef}
      className={`tilt-card ${className}`}
    >
      {children}
    </div>
  );
}