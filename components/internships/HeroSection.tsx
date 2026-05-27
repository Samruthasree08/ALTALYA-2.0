export default function HeroSection() {
  return (
    <section className="section-spacing container-width content-spacing">

      {/* TITLE */}
      <div style={{ textAlign: "center" }}>
        <h1 className="display-heading">
          Launch Your Career With Real-World Experience
        </h1>

        <p className="body-large" style={{ maxWidth: 850, margin: "20px auto" }}>
          We offer two distinct internship tracks designed to build your skills,
          expand your portfolio, and connect you with industry professionals —
          no matter where you are in your journey.
        </p>
      </div>

      {/* STATS */}
<div
  style={{
    display: "flex",
    justifyContent: "center",
    gap: "14px",
    flexWrap: "wrap",
    marginTop: "30px",
  }}
>
  <div className="glow-card" style={{ padding: "14px 18px", minHeight: "unset" }}>
    <div className="stat-card-number" style={{ fontSize: "1.6rem" }}>
      2
    </div>
    <div className="stat-card-label">Internship Tracks</div>
  </div>

  <div className="glow-card" style={{ padding: "14px 18px", minHeight: "unset" }}>
    <div className="stat-card-number" style={{ fontSize: "1.6rem" }}>
      100%
    </div>
    <div className="stat-card-label">Hands-on Learning</div>
  </div>

  <div className="glow-card" style={{ padding: "14px 18px", minHeight: "unset" }}>
    <div className="stat-card-number" style={{ fontSize: "1.6rem" }}>
      Certificate
    </div>
    <div className="stat-card-label">On Completion</div>
  </div>

  <div className="glow-card" style={{ padding: "14px 18px", minHeight: "unset" }}>
    <div className="stat-card-number" style={{ fontSize: "1.4rem" }}>
      All Levels
    </div>
    <div className="stat-card-label">Welcome</div>
  </div>
</div>
    </section>
  );
}
