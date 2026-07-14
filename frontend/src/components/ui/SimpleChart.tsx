import type { ChartDataPoint } from '../../mock/dashboard';
import './SimpleChart.css';

interface SimpleChartProps {
  data: ChartDataPoint[];
  title: string;
  subtitle?: string;
}

export default function SimpleChart({ data, title, subtitle }: SimpleChartProps) {
  const maxValue = Math.max(...data.map((d) => d.value));
  const bars = data.map((d) => ({
    ...d,
    height: (d.value / maxValue) * 100,
  }));

  return (
    <div className="simple-chart">
      <div className="chart-header">
        <div>
          <h3 className="chart-title">{title}</h3>
          {subtitle && <p className="chart-subtitle">{subtitle}</p>}
        </div>
        <div className="chart-legend">
          <span className="legend-dot" />
          <span>本周数据</span>
        </div>
      </div>
      <div className="chart-body">
        <div className="chart-bars">
          {bars.map((bar) => (
            <div key={bar.label} className="chart-bar-col">
              <div className="chart-bar-wrap">
                <div
                  className="chart-bar"
                  style={{ height: `${bar.height}%` }}
                >
                  <div className="chart-bar-glow" />
                </div>
              </div>
              <span className="chart-bar-label">{bar.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
