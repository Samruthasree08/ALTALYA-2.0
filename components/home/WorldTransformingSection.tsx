export default function WorldTransformingSection() {
  return (
    <section className="future-strip-section">
      <div className="container-width">
        <div className="future-strip-content">

          {/* Eyebrow */}
          <div className="eyebrow">
            IDENTITY SHIFT
          </div>

          {/* Heading */}
          <h2 className="section-heading future-heading">
            Your grandfather learned one skill for life.
            <br />
            You'll need three.
            <br />
            <span className="future-highlight">
              Start with AI.
            </span>
          </h2>

          {/* Timeline */}
          <div className="timeline-wrapper">

            {/* Line */}
            <div className="timeline-line" />

            {/* Era 1 */}
            <div className="timeline-card">
              <div className="timeline-era">
                1900s
              </div>

              <h3 className="timeline-title">
                Industrial
              </h3>

              <p className="timeline-text">
                Machines replaced muscle.
              </p>
            </div>

            {/* Era 2 */}
            <div className="timeline-card">
              <div className="timeline-era">
                2000s
              </div>

              <h3 className="timeline-title">
                Digital
              </h3>

              <p className="timeline-text">
                Software replaced paperwork.
              </p>
            </div>

            {/* Era 3 */}
            <div className="timeline-card timeline-card-active">
              <div className="timeline-era">
                NOW
              </div>

              <h3 className="timeline-title">
                AI →
              </h3>

              <p className="timeline-text">
                AI is replacing thinking.
                What's your move?
              </p>
            </div>

          </div>

          {/* Closing line */}
          <div className="future-closing">
            The people who adapt early shape the future.
            <span> Be the one.</span>
          </div>

        </div>
      </div>
    </section>
  );
}