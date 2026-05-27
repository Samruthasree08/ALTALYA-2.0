"use client";
import testimonials from "@/data/testimonials.json";

export default function TestimonialsSection() {
  return (
    <section className="section-spacing testimonials-section">
      <div className="container-width">

        <div className="testimonials-wrapper">

          <div className="content-spacing">
            <span className="eyebrow">
              Testimonials · Placements · Student Stories
            </span>

            <h2 className="section-heading testimonials-heading">
              Real people. Real jobs. Real Altalya.
            </h2>
          </div>

          <div className="testimonial-marquee">

            <div className="testimonial-track">

            {[...testimonials, ...testimonials].map((item, index) => (
              <div key={`${item.id}-${index}`} className="testimonial-card">

                <div className="testimonial-top">
                  <div className="testimonial-role">
                    {item.role}
                  </div>

                  <p className="testimonial-quote">
                    {item.quote}
                  </p>
                </div>

                <h3>
                  {item.name}
                </h3>

              </div>
            ))}

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}