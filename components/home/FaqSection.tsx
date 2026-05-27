"use client";

import { useState } from "react";

const faqs = [
  {
    question: "Is training online or offline?",
    answer:
      "Both. Offline at our Tiruppur centre, online via Zoom or Google Meet. All sessions are live — no pre-recorded videos.",
  },
  {
    question: "Do I need a tech background?",
    answer:
      "No. We train students from 12th grade, college students, working professionals, and career switchers. We start from wherever you are.",
  },
  {
    question: "What's the fee structure?",
    answer:
      "Fees vary by course. Contact us for a detailed breakdown — we also offer flexible payment options.",
  },
  {
    question: "Do you help with job placement?",
    answer:
      "Yes. We connect placed students with our hiring network. Alumni also post referrals in our community for current students.",
  },
  {
    question: "How long are the courses?",
    answer:
      "Ranges from 4 weeks (Core Python) to 16+ weeks (Full Stack AI Engineer). Each course page shows exact duration.",
  },
  {
    question: "Is Altalya recognised?",
    answer:
      "Yes — Altalya Solutions is DPIIT Recognised by the Government of India as a startup. Your training certificate carries that credibility.",
  },
];

export default function FaqSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section className="faq-section section-spacing">
      <div className="container-width">
        <div className="faq-wrapper">

          {/* HEADER */}

          <div className="content-spacing">
            <p className="eyebrow faq-eyebrow">
              The answers YOU need
            </p>

            <h2 className="section-heading faq-heading">
              Still thinking?
              <br />
              Here are the answers.
            </h2>
          </div>

          {/* FAQ LIST */}

          <div className="faq-list">
            {faqs.map((faq, index) => {
              const isActive = activeIndex === index;

              return (
                <div
                  key={index}
                  className={`faq-card ${
                    isActive ? "faq-card-active" : ""
                  }`}
                  onClick={() =>
                    setActiveIndex(
                      isActive ? null : index
                    )
                  }
                >
                  <div className="faq-question-row">

                    <h3 className="faq-question">
                      {faq.question}
                    </h3>

                    <div className="faq-icon">
                      {isActive ? "−" : "+"}
                    </div>
                  </div>

                  <div
                    className={`faq-answer-wrapper ${
                      isActive
                        ? "faq-answer-open"
                        : ""
                    }`}
                  >
                    <p className="faq-answer">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}