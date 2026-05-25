export default function Container({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="container-width">
      {children}
    </div>
  );
}