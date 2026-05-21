type SectionTitleProps = {
  title: string;
  subtitle?: string;
};

export default function SectionTitle({
  title,
  subtitle,
}: SectionTitleProps) {
  return (
    <div className="mb-16">
      <h2 className="text-5xl font-bold tracking-tight">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-4 max-w-2xl text-lg text-slate-400 leading-8">
          {subtitle}
        </p>
      )}
    </div>
  );
}