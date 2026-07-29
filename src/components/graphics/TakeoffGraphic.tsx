// Stylized steepening "takeoff" curve. Demo data.
const points = [
  [30, 205], [70, 200], [110, 190], [150, 170],
  [190, 130], [220, 85], [250, 45], [275, 20],
];
const path = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p[0]} ${p[1]}`).join(" ");
const area = `${path} L ${points[points.length - 1][0]} 210 L ${points[0][0]} 210 Z`;

export function TakeoffGraphic() {
  return (
    <svg viewBox="0 0 320 240" className="w-full h-full" role="img" aria-label="Capability takeoff curve">
      <rect width="320" height="240" fill="var(--panel-bg)" />
      <line x1="30" y1="210" x2="300" y2="210" stroke="var(--muted)" strokeWidth="1.5" />
      <line x1="30" y1="210" x2="30" y2="10" stroke="var(--muted)" strokeWidth="1.5" />
      <path d={area} fill="var(--accent)" opacity="0.12" />
      <path d={path} fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" />
      <circle cx={points[points.length - 1][0]} cy={points[points.length - 1][1]} r="5" fill="var(--accent)" />
      <text x="165" y="230" textAnchor="middle" fontSize="11" fill="var(--muted)">
        time →
      </text>
      <text x="165" y="24" textAnchor="middle" fontSize="11" fill="var(--accent)" fontWeight="600">
        capability, steepening
      </text>
    </svg>
  );
}
