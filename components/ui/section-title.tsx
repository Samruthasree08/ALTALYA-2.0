interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  description?: string;
}

export default function SectionTitle({
  eyebrow,
  title,
  description,
}: SectionTitleProps) {
  return (
    <div className="content-spacing max-w-[720px]">
      
      {eyebrow && (
        <div className="eyebrow">
          {eyebrow}
        </div>
      )}

      <h2 className="section-heading text-[var(--color-white)]">
        {title}
      </h2>

      {description && (
        <p className="body-large">
          {description}
        </p>
      )}

    </div>
  );
}