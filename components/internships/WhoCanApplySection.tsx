"use client";

export default function WhoCanApplySection() {
  const applicants = [
    "College Students",
    "Fresh Graduates",
    "Working Professionals",
    "Career Changers",
    "Freelancers",
    "Self-taught Learners",
  ];

  const perks = [
    {
      title: "Certified completion",
      desc: "Industry-recognized certificate upon finishing the program",
    },
    {
      title: "Expert mentorship",
      desc: "Dedicated mentors and project managers guide your journey",
    },
    {
      title: "Portfolio projects",
      desc: "Walk away with work samples that impress recruiters",
    },
    {
      title: "Industry network",
      desc: "Connect with professionals and peers in your field",
    },
  ];

  return (
    <section className="section-spacing container-width content-spacing">

      {/* =========================
          WHO CAN APPLY
      ========================== */}
      <div style={{ textAlign: "center" }}>
  <h2 className="section-heading">Who can apply</h2>
  <p className="body-text" style={{ marginTop: 10 }}>
    Open to All Backgrounds
  </p>
</div>

{/* CLEAN PILL LAYOUT (NO CARDS) */}
<div
  style={{
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "10px",
    marginTop: "20px",
  }}
>
  {[
    "College Students",
    "Fresh Graduates",
    "Working Professionals",
    "Career Changers",
    "Freelancers",
    "Self-taught Learners",
  ].map((item) => (
    <span
      key={item}
      style={{
        padding: "8px 14px",
        borderRadius: "999px",
        border: "1px solid var(--color-cyan-border)",
        background: "transparent",
        fontSize: "0.85rem",
        color: "var(--color-white)",
        whiteSpace: "nowrap",
      }}
    >
      {item}
    </span>
  ))}
</div>

      {/* =========================
          WHY JOIN US
      ========================== */}
      <div style={{ textAlign: "center", marginTop: "60px" }}>
        <h2 className="section-heading">Why join us</h2>
      </div>

      <div className="card-grid">
        {perks.map((p) => (
          <div key={p.title} className="glow-card">
            <h3 className="card-heading">{p.title}</h3>
            <p className="body-text" style={{ marginTop: 10 }}>
              {p.desc}
            </p>
          </div>
        ))}
      </div>


    </section>
  );
}