// Stylized log-scale compute-growth curve. Static demo data — not a real dataset.
const points = [
  [30, 200], [60, 190], [90, 175], [120, 150],
  [150, 118], [180, 82], [210, 48], [240, 24], [270, 12],
];
const path = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p[0]} ${p[1]}`).join(" ");

export function ComputeGraphic() {
  return (
    <svg viewBox="0 0 320 240" className="w-full h-full" role="img" aria-label="Compute growth chart">
      <rect width="320" height="240" fill="var(--panel-bg)" />
      {/* axes */}
      <line x1="30" y1="210" x2="300" y2="210" stroke="var(--muted)" strokeWidth="1.5" />
      <line x1="30" y1="210" x2="30" y2="10" stroke="var(--muted)" strokeWidth="1.5" />
      {/* gridlines (log-scale decades) */}
      {[210, 160, 110, 60, 10].map((y) => (
        <line key={y} x1="30" y1={y} x2="300" y2={y} stroke="var(--muted)" strokeWidth="0.5" opacity="0.3" />
      ))}
      <path d={path} fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" />
      {points.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i === points.length - 1 ? 5 : 3} fill="var(--accent)" />
      ))}
      <text x="165" y="230" textAnchor="middle" fontSize="11" fill="var(--muted)">
        training compute (log scale) →
      </text>
      <text x="20" y="15" textAnchor="end" fontSize="11" fill="var(--muted)" transform="rotate(-90 20 110)">
        FLOP
      </text>
    </svg>
  );
}
