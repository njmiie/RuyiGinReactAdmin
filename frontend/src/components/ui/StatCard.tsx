import { useEffect, useState } from 'react';
import './StatCard.css';

interface StatCardProps {
  title: string;
  value: string;
  trend: number;
  trendLabel: string;
  icon: string;
  color: string;
  delay?: number;
}

function StatIcon({ name, color }: { name: string; color: string }) {
  const icons: Record<string, JSX.Element> = {
    users: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <circle cx="8" cy="7" r="3.5" stroke={color} strokeWidth="1.8" />
        <path d="M1.5 19c0-3.5 3-6.5 6.5-6.5s6.5 3 6.5 6.5" stroke={color} strokeWidth="1.8" />
        <circle cx="16" cy="7" r="2.5" stroke={color} strokeWidth="1.8" opacity="0.4" />
        <path d="M12.5 16.5c0-1.8 1.3-3.5 3.2-3.8" stroke={color} strokeWidth="1.8" opacity="0.4" />
      </svg>
    ),
    orders: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <rect x="3" y="2" width="16" height="18" rx="2.5" stroke={color} strokeWidth="1.8" />
        <line x1="7" y1="8" x2="15" y2="8" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
        <line x1="7" y1="12" x2="13" y2="12" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
        <line x1="7" y1="16" x2="10" y2="16" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
    revenue: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <circle cx="11" cy="11" r="9" stroke={color} strokeWidth="1.8" />
        <text x="11" y="15" textAnchor="middle" fill={color} fontSize="12" fontWeight="700">¥</text>
      </svg>
    ),
    conversion: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M2 16l5-5 3 3 6-7" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M14 6h5v5" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="17" cy="17" r="3.5" stroke={color} strokeWidth="1.2" opacity="0.3" />
      </svg>
    ),
  };
  return icons[name] || icons.users;
}

/** 数字动画 Hook */
function useCountUp(target: string, duration = 1200) {
  const [display, setDisplay] = useState('0');

  useEffect(() => {
    const num = parseFloat(target.replace(/[^0-9.]/g, ''));
    if (isNaN(num)) {
      setDisplay(target);
      return;
    }

    const isCurrency = target.startsWith('¥');
    const isPercent = target.endsWith('%');
    const prefix = isCurrency ? '¥' : '';
    const suffix = isPercent ? '%' : '';
    const startTime = performance.now();

    function tick(now: number) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // easeOutExpo
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);

      const current = num * eased;

      if (isPercent) {
        setDisplay(`${prefix}${current.toFixed(1)}${suffix}`);
      } else if (isCurrency) {
        setDisplay(`${prefix}${Math.round(current).toLocaleString()}`);
      } else {
        // 含逗号的大数保持格式
        const hasComma = target.includes(',');
        if (hasComma) {
          const formatted = Math.round(current).toLocaleString();
          setDisplay(formatted);
        } else {
          setDisplay(`${Math.round(current).toLocaleString()}`);
        }
      }

      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    }

    requestAnimationFrame(tick);
  }, [target]);

  return display;
}

export default function StatCard({ title, value, trend, trendLabel, icon, color, delay = 0 }: StatCardProps) {
  const isPositive = trend >= 0;
  const animatedValue = useCountUp(value);

  return (
    <div className="stat-card" style={{ animationDelay: `${delay}ms` }}>
      <div className="stat-card-glass" style={{ borderColor: `${color}18` }}>
        {/* 渐变光晕 */}
        <div
          className="stat-ambient-glow"
          style={{
            background: `radial-gradient(ellipse at 60% 20%, ${color}12 0%, transparent 60%)`,
          }}
        />

        <div className="stat-card-header">
          <div className="stat-icon-wrap" style={{ background: `${color}15` }}>
            <StatIcon name={icon} color={color} />
          </div>
          <span
            className="stat-trend"
            style={{
              color: isPositive ? '#22c55e' : '#ef4444',
              background: isPositive ? 'rgba(34,197,94,0.1)' : 'rgba(239,68,68,0.1)',
            }}
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              style={{ transform: isPositive ? 'none' : 'rotate(180deg)' }}
            >
              <path d="M6 2l4 5H2l4-5z" fill="currentColor" />
            </svg>
            {Math.abs(trend)}%
          </span>
        </div>

        <div className="stat-card-body">
          <span className="stat-value" style={{ color }}>
            {animatedValue}
          </span>
          <span className="stat-title">{title}</span>
        </div>

        <div className="stat-card-footer">
          <span className="stat-trend-label">{trendLabel}</span>
          <div className="stat-mini-bar" style={{ background: color }}>
            <div className="stat-mini-bar-inner" style={{ width: `${Math.min(Math.abs(trend) * 5, 100)}%` }} />
          </div>
        </div>
      </div>
    </div>
  );
}
