export function SectionTitle({
  eyebrow,
  title,
  link = false,
}: {
  eyebrow: string;
  title: string;
  link?: boolean;
}) {
  return (
    <div className="section-title">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
      </div>
      {link && (
        <a className="text-link" href="/menu/">
          القائمة كاملة <span aria-hidden="true">←</span>
        </a>
      )}
    </div>
  );
}
