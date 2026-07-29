export function IntroGraphic() {
  return (
    <svg viewBox="0 0 320 240" className="w-full h-full" role="img" aria-label="Intro illustration">
      <rect width="320" height="240" fill="var(--panel-bg)" />
      <circle cx="160" cy="100" r="54" fill="none" stroke="var(--accent)" strokeWidth="3" />
      <circle cx="160" cy="100" r="34" fill="var(--accent)" opacity="0.15" />
      <text x="160" y="106" textAnchor="middle" fontSize="14" fill="var(--accent)" fontFamily="var(--font-mono, monospace)">
        agent
      </text>
      <g stroke="var(--accent)" strokeWidth="2" opacity="0.6">
        <line x1="160" y1="46" x2="160" y2="20" />
        <line x1="160" y1="154" x2="160" y2="180" />
        <line x1="106" y1="100" x2="80" y2="100" />
        <line x1="214" y1="100" x2="240" y2="100" />
      </g>
      <text x="160" y="220" textAnchor="middle" fontSize="12" fill="var(--muted)">
        scroll to change this panel
      </text>
    </svg>
  );
}
