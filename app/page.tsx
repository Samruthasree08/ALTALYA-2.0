import Container from "@/components/layout/Container";
import Section from "@/components/layout/Section";

import Button from "@/components/ui/Button";
import SectionTitle from "@/components/ui/section-title";

import Reveal from "@/components/animations/reveal";

export default function Home() {
  return (
    <main>
      <Section>
        <Container>
          <div className="content-spacing">
            <Reveal>
              <SectionTitle
                eyebrow="Altalya Design System"
                title="Global UI Foundation"
                description="Testing the cinematic design system before building the actual website."
              />
            </Reveal>

            <Reveal>
              <div className="flex flex-wrap gap-4">
                <Button>
                  Primary Button
                </Button>

                <Button variant="secondary">
                  Secondary Button
                </Button>
              </div>
            </Reveal>

            <Reveal>
              <div className="card-grid">
                <div className="glow-card">
                  <div className="eyebrow">
                    AI / ML
                  </div>

                  <h3 className="card-heading">
                    Future-focused training
                  </h3>

                  <p className="body-text">
                    Live mentor-led sessions with real-world
                    project learning and placement-focused
                    mentorship.
                  </p>
                </div>

                <div className="glow-card">
                  <div className="eyebrow">
                    Full Stack
                  </div>

                  <h3 className="card-heading">
                    Build production apps
                  </h3>

                  <p className="body-text">
                    Learn React, Node.js, APIs,
                    deployment, collaboration, and
                    scalable architectures.
                  </p>
                </div>

                <div className="glow-card">
                  <div className="eyebrow">
                    Cloud & DevOps
                  </div>

                  <h3 className="card-heading">
                    Deploy modern systems
                  </h3>

                  <p className="body-text">
                    Master Docker, CI/CD, AWS,
                    monitoring, and infrastructure
                    automation.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <Reveal>
            <div className="glow-card content-spacing">
              <div className="eyebrow">
                Motion Test
              </div>

              <h2 className="section-heading max-w-[900px]">
                The website should feel immersive,
                cinematic, and futuristic.
              </h2>

              <p className="body-large max-w-[700px]">
                Smooth scrolling, reveal animations,
                spacing rhythm, and premium visual
                systems together create the feeling
                of a next-generation AI platform.
              </p>

              <div>
                <Button>
                  Experience Altalya →
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>
    </main>
  );
}