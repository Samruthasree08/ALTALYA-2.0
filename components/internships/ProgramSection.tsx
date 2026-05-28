"use client";

import { useState } from "react";
import InternshipModal from "./InternshipModal";

type Internship = {
  title: string;
  formLink: string;
};

export default function ProgramsSection() {

  const [selectedInternship, setSelectedInternship] =
    useState<Internship | null>(null);

  const openModal = (internship: Internship) => {
    setSelectedInternship(internship);
  };

  const closeModal = () => {
    setSelectedInternship(null);
  };

  return (
    <section className="section-spacing container-width">

      <div
        className="card-grid"
        style={{
          gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
          alignItems: "stretch",
        }}
      >

        {/* TRACK 01 */}
        <div className="glow-card">

          <p className="eyebrow">
            Track 01 — Training Program
          </p>

          <h2 className="card-heading">
            Skill Development Internship
          </h2>

          <div className="internship-image-wrapper">

            <img
              src="/internships/skill.jpg"
              alt="Skill Internship"
              className="internship-image"
            />

          </div>

          <p className="body-text">
            Structured training with expert mentors, at your own pace
          </p>

          <p className="body-text">
            This program is built for learners who want a guided,
            curriculum-driven experience.
          </p>

          <button
            className="primary-button"
            onClick={() =>
              openModal({
                title: "Skill Development Internship",
                formLink:
                  "https://docs.google.com/forms/d/e/1FAIpQLSdnZu3ZXrgBuPv7m0Y6qqD3v7gi-WJtzMgVpQtiiAb8DJJh-w/viewform",
              })
            }
          >
            Learn More
          </button>

        </div>

        {/* TRACK 02 */}
        <div className="glow-card">

          <p className="eyebrow">
            Track 02 — Project-Based Program
          </p>

          <h2 className="card-heading">
            Industry Project Internship
          </h2>

          <div className="internship-image-wrapper">

            <img
              src="/internships/product.jpg"
              alt="Product Internship"
              className="internship-image"
            />

          </div>

          <p className="body-text">
            Work on real projects with structured feedback cycles.
          </p>

          <button
            className="primary-button"
            onClick={() =>
              openModal({
                title: "Industry Project Internship",
                formLink:
                  "https://docs.google.com/forms/d/e/1FAIpQLSdnZu3ZXrgBuPv7m0Y6qqD3v7gi-WJtzMgVpQtiiAb8DJJh-w/viewform",
              })
            }
          >
            Learn More
          </button>

        </div>

      </div>

      {/* MODAL */}
      {selectedInternship && (
        <InternshipModal
          title={selectedInternship.title}
          formLink={selectedInternship.formLink}
          onClose={closeModal}
        />
      )}

    </section>
  );
}