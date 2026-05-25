export default function Section({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="section-spacing">
      {children}
    </section>
  );
}