import StatCard from '../components/ui/StatCard';
import SimpleChart from '../components/ui/SimpleChart';
import ActivityList from '../components/ui/ActivityList';
import { mockStats, mockChartData, mockActivities } from '../mock/dashboard';
import './Dashboard.css';

export default function Dashboard() {
  return (
    <div className="dashboard">
      {/* 欢迎区 */}
      <div className="dash-hero">
        <div className="dash-hero-content">
          <div className="dash-hero-badge">
            <span className="hero-dot" />
            <span>系统运行正常</span>
          </div>
          <h1 className="dash-hero-title">
            早上好，<span className="hero-name">大鹏</span>
          </h1>
          <p className="dash-hero-subtitle">
            今天是 2024 年 7 月 14 日 · 你的系统一切正常
          </p>
        </div>
        <div className="dash-hero-stats">
          <div className="hero-stat">
            <span className="hero-stat-value">99.9%</span>
            <span className="hero-stat-label">系统可用率</span>
          </div>
          <div className="hero-stat">
            <span className="hero-stat-value">128ms</span>
            <span className="hero-stat-label">平均响应</span>
          </div>
          <div className="hero-stat">
            <span className="hero-stat-value">6</span>
            <span className="hero-stat-label">活跃模块</span>
          </div>
        </div>
      </div>

      {/* Bento Grid 统计卡片 */}
      <section className="dash-bento">
        {mockStats.map((stat, index) => (
          <div key={stat.id} className="bento-card" style={{ animationDelay: `${index * 80}ms` }}>
            <StatCard {...stat} delay={0} />
          </div>
        ))}
      </section>

      {/* 主内容区 - Bento 布局 */}
      <section className="dash-main-grid">
        {/* 左侧：图表 + 快捷操作 */}
        <div className="dash-main-left">
          <div className="panel panel-chart">
            <SimpleChart
              data={mockChartData}
              title="周访问量趋势"
              subtitle="最近 7 天数据"
            />
          </div>

          <div className="panel panel-quick">
            <h3 className="panel-title">快捷操作</h3>
            <div className="quick-grid-bento">
              {[
                { label: '新建用户', desc: '添加平台用户', color: '#3b82f6', grad: 'linear-gradient(135deg, #3b82f6, #2563eb)' },
                { label: '创建订单', desc: '录入新订单', color: '#06b6d4', grad: 'linear-gradient(135deg, #06b6d4, #0891b2)' },
                { label: '数据导出', desc: '导出报表数据', color: '#c9a96e', grad: 'linear-gradient(135deg, #c9a96e, #a8884a)' },
                { label: '系统配置', desc: '全局设置管理', color: '#a78bfa', grad: 'linear-gradient(135deg, #a78bfa, #7c3aed)' },
              ].map((action) => (
                <button key={action.label} className="quick-card-bento">
                  <div className="quick-card-icon" style={{ background: action.grad }}>
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path d="M10 3v14M3 10h14" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </div>
                  <div className="quick-card-info">
                    <span className="quick-card-label">{action.label}</span>
                    <span className="quick-card-desc">{action.desc}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 右侧：动态 + 系统信息 */}
        <div className="dash-main-right">
          <div className="panel panel-activity">
            <ActivityList items={mockActivities} title="最近动态" />
          </div>

          <div className="panel panel-system">
            <h3 className="panel-title">系统信息</h3>
            <div className="sys-grid">
              {[
                { label: '框架版本', value: 'React 19 + TS', icon: '⚛️' },
                { label: '构建工具', value: 'Vite 6', icon: '⚡' },
                { label: 'UI 主题', value: '如意国风科技蓝', icon: '🎨' },
                { label: '数据模式', value: 'Mock', icon: '📡' },
              ].map((item) => (
                <div key={item.label} className="sys-item">
                  <span className="sys-icon">{item.icon}</span>
                  <div className="sys-info">
                    <span className="sys-label">{item.label}</span>
                    <span className="sys-value">{item.value}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* 进度条 */}
            <div className="sys-progress-section">
              <div className="sys-progress-header">
                <span>存储空间</span>
                <span>64%</span>
              </div>
              <div className="sys-progress-bar">
                <div className="sys-progress-fill" style={{ width: '64%' }} />
              </div>
            </div>
            <div className="sys-progress-section">
              <div className="sys-progress-header">
                <span>内存使用</span>
                <span>42%</span>
              </div>
              <div className="sys-progress-bar">
                <div className="sys-progress-fill sys-progress-accent" style={{ width: '42%' }} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
