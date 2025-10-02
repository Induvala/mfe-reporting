import React from "react";

export default function ReportDashboard() {
  const data = [30, 55, 20, 75, 40];

  return (
    <div>
      <h3>Report Dashboard</h3>
      <svg width="400" height="120" role="img" aria-label="simple bar chart">
        {data.map((v, i) => (
          <rect key={i} x={i * 70 + 10} y={120 - v} width="40" height={v} />
        ))}
        {data.map((v, i) => (
          <text key={"t" + i} x={i * 70 + 30} y={120 - v - 6} textAnchor="middle" fontSize={10}>
            {v}
          </text>
        ))}
      </svg>
      <p>Simple inlined chart — replace with Recharts/Chart.js in production.</p>
    </div>
  );
}
