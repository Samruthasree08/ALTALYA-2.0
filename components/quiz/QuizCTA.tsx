"use client";

type Props = {
  onOpen: () => void;
};

export default function QuizCTA({ onOpen }: Props) {
  return (
    <section className="section-spacing">
      <div className="container-width">

        <div className="glow-card content-spacing">

          <div className="eyebrow">
            COURSE RECOMMENDATION
          </div>

          <h2 className="section-heading">
            Not sure where to start?
            <br />
            Let us guide you.
          </h2>

          <p className="body-large">
            Take a quick 2-minute quiz and discover
            the perfect tech path for your skill level.
          </p>

          <div>
            <button
              className="primary-button"
              onClick={onOpen}
            >
              Take Career Quiz
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}