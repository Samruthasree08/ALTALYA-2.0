import Button from "@/components/ui/Button";
import Reveal from "@/components/animations/reveal";

export default function HeroSection() {
  return (
    <section className="hero-section">
      <div className="container-width">
        <div className="hero-wrapper">

          <Reveal>
            <div className="hero-content">

              <p className="eyebrow">
                AI · IT Training · DPIIT Recognised
              </p>

              <h1 className="hero-heading">
                AI is replacing jobs.
                <br />
                Be the one who builds AI instead.
              </h1>

              <p className="hero-subtext">
                Live training by industry experts.
                Online via Zoom · Offline in Tiruppur.
              </p>

            </div>
          </Reveal>

          <Reveal>
            <div className="hero-actions">

              <Button>
                Explore Courses →
              </Button>

              <Button variant="secondary">
                See how it works
              </Button>

            </div>
          </Reveal>

          <Reveal>
            <p className="hero-trustline">
              DPIIT Recognised · 500+ Trained · Zero Pre-recorded Content
            </p>
          </Reveal>

        </div>
      </div>
    </section>
  );
}