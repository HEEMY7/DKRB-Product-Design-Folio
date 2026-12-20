export function Placeholder({ label }: { label: string }) {
  if (process.env.NODE_ENV === "production") return null;
  return (
    <div className="placeholder" role="img" aria-label={`Asset needed: ${label}`}>
      <span className="detail">
        <span className="label">Asset needed</span>
        <br />
        {label}
      </span>
    </div>
  );
}
