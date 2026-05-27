interface ProgramCard {
  title: string;
  description: string;
  features: string[];
  color: string;
  featured: boolean;
}

export default function ProgramCard({
  title,
  description,
  features,
  color,
  featured,
}: ProgramCard) {
  return (
    <div
      className="glow-card"
      style={{
        borderTop: `3px solid ${color}`,
        boxShadow: featured
          ? `0 0 0 2px ${color}33, 0 10px 40px rgba(0,0,0,0.05)`
          : undefined,
      }}
    >
      <h2 className="card-heading">{title}</h2>

      <p className="body-text">{description}</p>

      <ul className="body-text">
        {features.map((f: string) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
    </div>
  );
}