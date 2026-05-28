"use client";

import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";
import type { Engine } from "tsparticles-engine";

export default function HeroParticles() {
  const particlesInit = async (engine: Engine) => {
    await loadSlim(engine);
  };

  return (
    <div
    style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        minHeight: "100%",
        zIndex: 0,
        pointerEvents: "none",
        }}
    >
      <Particles
        id="hero-particles"
        init={particlesInit}
        options={{
          fullScreen: false,

          background: {
            color: "transparent",
          },

          fpsLimit: 60,

          particles: {
            number: {
              value: 70,
              density: {
                enable: true,
                area: 900,
              },
            },

            color: {
              value: "#00C8E8",
            },

            links: {
              enable: true,
              color: "#00C8E8",
              distance: 140,
              opacity: 0.28,
              width: 1,
            },

            move: {
              enable: true,
              speed: 0.8,
              direction: "none",
              outModes: {
                default: "bounce",
              },
            },

            opacity: {
              value: 0.45,
            },

            size: {
              value: { min: 1, max: 3 },
            },
          },

          interactivity: {
            events: {
              onHover: {
                enable: true,
                mode: "grab",
              },
            },

            modes: {
              grab: {
                distance: 180,

                links: {
                  opacity: 0.45,
                },
              },
            },
          },
        }}
      />
    </div>
  );
}