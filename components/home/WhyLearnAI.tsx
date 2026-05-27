import Container from "@/components/layout/Container";
import Section from "@/components/layout/Section";
import Reveal from "@/components/animations/reveal";

export default function WhyLearnAI() {
  return (
    <Section>
      <Container>
        <div className="content-spacing why-ai-compact">

          {/* Eyebrow */}
          <Reveal>
            <div className="eyebrow">
              The world's biggest report just told you something.
            </div>
          </Reveal>

          {/* Main Headline */}
          <Reveal>
            <div className="content-spacing why-ai-compact">

              <div className="massive-stat">
                65%
              </div>

              <h2 className="section-heading why-ai-heading">
                of today's jobs won't exist in 10 years.
              </h2>

              <p className="body-large why-ai-content">
                But AI engineers, cloud architects, and full-stack developers?
                The demand is exploding.
              </p>

            </div>
          </Reveal>

          {/* Stats Grid */}
          <Reveal>
            <div className="mini-stats-grid">

              {/* Card 1 */}
              <div className="mini-stat-card">
                <div className="stat-card-number">
                  97M+
                </div>

                <p className="stat-card-label">
                  New tech roles emerging by 2025 — WEF Future of Jobs Report
                </p>
              </div>

              {/* Card 2 */}
              <div className="mini-stat-card">
                <div className="stat-card-number">
                  #1
                </div>

                <p className="stat-card-label">
                  AI & ML Specialist is the fastest growing job globally — LinkedIn 2024
                </p>
              </div>

              {/* Card 3 */}
              <div className="mini-stat-card">
                <div className="stat-card-number">
                  ₹8–30L
                </div>

                <p className="stat-card-label">
                  Average salary range for AI/ML roles in India — AmbitionBox 2024
                </p>
              </div>

              {/* Card 4 */}
              <div className="mini-stat-card">
                <div className="stat-card-number">
                  3.5M
                </div>

                <p className="stat-card-label">
                  Unfilled cybersecurity jobs worldwide — ISC² 2023
                </p>
              </div>

            </div>
          </Reveal>

          {/* Closing Line */}
          <Reveal>
            <h2 className="section-heading why-ai-heading">
              The question isn't whether to learn tech.
              <br />
              It's whether you can afford not to.
            </h2>
          </Reveal>

        </div>
      </Container>
    </Section>
  );
}