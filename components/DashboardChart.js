
"use client";

import { useState } from "react";
import { ChartNoAxesCombined } from "lucide-react";

export default function DashboardChart({
  title = "Monthly Revenue",
  data = [],
  type = "bar",
  unit = "k",
}) {
  const [period, setPeriod] = useState("Last 6 Months");

  const safeData = Array.isArray(data) ? data : [];

  const maxValue = Math.max(
    ...safeData.map((item) => Number(item.value) || 0),
    1
  );

  return (
    <section className="dashboard-chart">
      <div className="chart-header">
        <div>
          <ChartNoAxesCombined size={19} />
          <h3>{title}</h3>
        </div>

        <div className="chart-period">
          <select
            value={period}
            onChange={(event) => setPeriod(event.target.value)}
            aria-label="Chart period"
          >
            <option>Last 6 Months</option>
            <option>Last 12 Months</option>
            <option>This Year</option>
          </select>
        </div>
      </div>

      <div className="chart-body">
        <div className="chart-y-axis">
          <span>{maxValue}{unit}</span>
          <span>{Math.round(maxValue * 0.75)}{unit}</span>
          <span>{Math.round(maxValue * 0.5)}{unit}</span>
          <span>{Math.round(maxValue * 0.25)}{unit}</span>
          <span>0</span>
        </div>

        <div className={`chart-bars ${type === "line" ? "line-chart" : ""}`}>
          {safeData.map((item, index) => {
            const height = Math.max(
              3,
              ((Number(item.value) || 0) / maxValue) * 100
            );

            return (
              <div className="chart-bar-column" key={`${item.label}-${index}`}>
                <div className="chart-bar-area">
                  <div
                    className="chart-bar"
                    style={{ height: `${height}%` }}
                    title={`${item.label}: ${item.value}${unit}`}
                  />

                  {type === "line" && (
                    <span
                      className="chart-point"
                      style={{ bottom: `${height}%` }}
                    />
                  )}
                </div>

                <span className="chart-label">{item.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
