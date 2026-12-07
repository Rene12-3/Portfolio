export default function Flow({ steps }: { steps: string[] }) {
  const n = steps.length, gap = 26, bw = (880 - (n - 1) * gap) / n;
  return (
    <svg viewBox="0 0 960 350" role="img" aria-label={`Simplified flow: ${steps.map((s) => s.split("|")[0]).join(", ")}`} xmlns="http://www.w3.org/2000/svg">
      {steps.map((s, i) => {
        const [a, b = ""] = s.split("|"), x = 40 + i * (bw + gap);
        return (
          <g key={s}>
            <rect x={x} y={125} width={bw} height={100} rx={8} style={{ fill: "var(--surface2)", stroke: "var(--accent)", strokeWidth: 1.5 }} />
            <text x={x + bw / 2} y={168} textAnchor="middle" style={{ fill: "var(--text)", font: "600 17px Commissioner,sans-serif" }}>{a}</text>
            <text x={x + bw / 2} y={196} textAnchor="middle" style={{ fill: "var(--muted)", font: "14px Commissioner,sans-serif" }}>{b}</text>
            {i < n - 1 && <path d={`M${x + bw + 4} 175h${gap - 14}m-6-6l6 6-6 6`} style={{ fill: "none", stroke: "var(--accent)", strokeWidth: 2 }} />}
          </g>
        );
      })}
    </svg>
  );
}
