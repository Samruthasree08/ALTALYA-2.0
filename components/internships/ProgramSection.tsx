"use client";
import { useState } from "react";
import InternshipModal from "./InternshipModal";
import InternshipApplyButton from "@/components/actions/InternshipApplyButton";
export default function ProgramsSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedInternship, setSelectedInternship] = useState("");

  const openModal = (title: string) => {
    setSelectedInternship(title);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <section className="section-spacing container-width">
      
      {/* FORCE HORIZONTAL LAYOUT */}
      <div
        className="card-grid"
        style={{
          gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
          alignItems: "stretch",
        }}
      >

        {/* =========================
            TRACK 01
        ========================== */}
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
            curriculum-driven experience. You'll receive expert instruction,
            access to curated resources, and one-on-one mentoring.
          </p>

          

          <p className="body-text">
            <strong>Ideal for:</strong> Students, Beginners & Career Switchers
          </p>

          <button
  className="primary-button"
  onClick={() => openModal("Skill Development Internship")}
>
  Learn More
</button>
        </div>

        {/* =========================
            TRACK 02
        ========================== */}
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
            Work on real projects. We act as your project manager.
          </p>

          <p className="body-text">
            Step into real-world execution with live projects, deadlines,
            reviews, and structured feedback cycles.
          </p>

          

          <p className="body-text">
            <strong>Ideal for:</strong> Graduates, Professionals & Self-starters
          </p>

          <button
  className="primary-button"
  onClick={() => openModal("Industry Project Internship")}
>
  Learn More
</button>
        </div>

      </div>
      {selectedInternship && (
  <InternshipModal
    title={selectedInternship}
    onClose={() => setSelectedInternship("")}
  />
)}
<InternshipApplyButton />
    </section>
  );
}