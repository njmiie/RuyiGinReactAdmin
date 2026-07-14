import StatCard from '../components/ui/StatCard';
import SimpleChart from '../components/ui/SimpleChart';
import ActivityList from '../components/ui/ActivityList';
import { mockStats, mockChartData, mockActivities } from '../mock/dashboard';
import './Dashboard.css';

export default function Dashboard() {
  return (
    <div className="dashboard">
      <div className="dash-header">
        <div>
          <h1 className="dash-title">仪表盘</h1>
          <p className="dash-subtitle">
            欢迎回来，大鹏。这是你的系统概览。
          </p>
        </div>
        <div className="dash-actions">
          <button className="dash-btn">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            新建
          </button>
          <button className="dash-btn dash-btn-primary">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 2h4v4H2zM8 2h4v4H8zM2 8h4v4H2zM8 8h4v4H8z" stroke="currentColor" strokeWidth="1.5" />
            </svg>
            视图
          </button>
        </div>
      </div>

      {/* 统计卡片 */}
      <section className="dash-stats">
        {mockStats.map((stat, index) => (
          <StatCard
            key={stat.id}
            {...stat}
            delay={index * 100}
          />
        ))}
      </section>

      {/* 图表 + 活动区域 */}
      <section className="dash-grid">
        <div className="dash-grid-main">
          <SimpleChart
            data={mockChartData}
            title="周访问量趋势"
            subtitle="2024年7月第二周"
          />

          {/* 快捷入口 */}
          <div className="dash-quick-actions">
            <h3 className="quick-title">快捷操作</h3>
            <div className="quick-grid">
              {[
                { label: '新建用户', icon: '+', color: '#3b82f6' },
                { label: '创建订单', icon: '📋', color: '#06b6d4' },
                { label: '数据导出', icon: '📊', color: '#c9a96e' },
                { label: '系统配置', icon: '⚙️', color: '#a78bfa' },
              ].map((action) => (
                <button key={action.label} className="quick-card">
                  <div
                    className="quick-icon"
                    style={{ background: `${action.color}18`, color: action.color }}
                  >
                    {action.icon}
                  </div>
                  <span className="quick-label">{action.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="dash-grid-side">
          <ActivityList items={mockActivities} title="最近动态" />

          {/* 系统信息 */}
          <div className="system-info">
            <h3 className="system-title">系统信息</h3>
            <div className="system-items">
              <div className="system-row">
                <span className="system-label">框架版本</span>
                <span className="system-value">React 19 + TypeScript</span>
              </div>
              <div className="system-row">
                <span className="system-label">构建工具</span>
                <span className="system-value">Vite 6</span>
              </div>
              <div className="system-row">
                <span className="system-label">主题</span>
                <span className="system-value">如意国风科技蓝</span>
              </div>
              <div className="system-row">
                <span className="system-label">数据模式</span>
                <span className="system-value-badge">Mock (开发中)</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
