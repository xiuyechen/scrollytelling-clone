// Stylized bar comparison: human vs agent research-hours per week. Demo data.
const bars = [
  { label: "wk 1", human: 40, agent: 8 },
  { label: "wk 2", human: 38, agent: 22 },
  { label: "wk 3", human: 34, agent: 46 },
  { label: "wk 4", human: 30, agent: 70 },
];
const chartWidth = 260;
const chartHeight = 180;
const groupWidth = chartWidth / bars.length;
const barWidth = 22;
const maxVal = 80;

export function AgentsGraphic() {
  return (
    <svg viewBox="0 0 320 240" className="w-full h-full" role="img" aria-label="Human vs agent research hours chart">
      <rect width="320" height="240" fill="var(--panel-bg)" />
      <line x1="30" y1="210" x2="300" y2="210" stroke="var(--muted)" strokeWidth="1.5" />
      {bars.map((b, i) => {
        const gx = 30 + i * groupWidth;
        const humanH = (b.human / maxVal) * chartHeight;
        const agentH = (b.agent / maxVal) * chartHeight;
        return (
          <g key={b.label}>
            <rect
              x={gx + groupWidth / 2 - barWidth - 2}
              y={210 - humanH}
              width={barWidth}
              height={humanH}
              fill="var(--muted)"
            />
            <rect
              x={gx + groupWidth / 2 + 2}
              y={210 - agentH}
              width={barWidth}
              height={agentH}
              fill="var(--accent)"
            />
            <text x={gx + groupWidth / 2} y="224" textAnchor="middle" fontSize="10" fill="var(--muted)">
              {b.label}
            </text>
          </g>
        );
      })}
      <g transform="translate(30, 16)" fontSize="10" fill="var(--muted)">
        <rect width="10" height="10" fill="var(--muted)" />
        <text x="14" y="9">human-hrs</text>
        <rect x="90" width="10" height="10" fill="var(--accent)" />
        <text x="104" y="9">agent-hrs</text>
      </g>
    </svg>
  );
}
