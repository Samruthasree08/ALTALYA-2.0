import "./home.css";

export default function FinalCTA() {
  return (
    <section className="final-cta-section section-spacing">
      <div className="container-width">
        <div className="final-cta-wrapper">

          <div className="eyebrow">
            Final Step
          </div>

          <h2 className="section-heading final-cta-heading">
            Your next chapter starts <br />
            with one conversation.
          </h2>

          <p className="body-large final-cta-subline">
            No commitment. No pressure. Just tell us where you are —
            we’ll tell you where you can go.
          </p>

          <a
            href="/auth"
            className="primary-button final-cta-button"
          >
            Apply Now — It’s Free to Enquire
          </a>

          <p className="final-cta-micro">
            No spam. No fees to enquire. We’ll reach out within 24 hours.
          </p>

        </div>
      </div>
    </section>
  );
}