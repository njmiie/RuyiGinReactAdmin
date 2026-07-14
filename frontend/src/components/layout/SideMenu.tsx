import { mockMenuItems } from '../../mock/dashboard';
import './SideMenu.css';

interface SideMenuProps {
  collapsed?: boolean;
  activeKey?: string;
  onMenuClick?: (key: string) => void;
}

// 简易图标组件
function MenuIcon({ name }: { name: string }) {
  const icons: Record<string, JSX.Element> = {
    dashboard: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <rect x="1" y="1" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
        <rect x="10" y="1" width="7" height="4" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
        <rect x="10" y="7" width="7" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
        <rect x="1" y="10" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
    users: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <circle cx="6.5" cy="5.5" r="2.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M1.5 15c0-2.5 2.2-4.5 5-4.5s5 2 5 4.5" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="13" cy="5.5" r="2" stroke="currentColor" strokeWidth="1.5" opacity="0.5" />
        <path d="M10 13c0-1.3 1-2.5 2.5-2.8" stroke="currentColor" strokeWidth="1.5" opacity="0.5" />
      </svg>
    ),
    orders: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <rect x="2" y="1" width="14" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <line x1="5" y1="6" x2="13" y2="6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="5" y1="9" x2="11" y2="9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="5" y1="12" x2="9" y2="12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    products: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <rect x="1" y="4" width="7" height="5" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
        <rect x="10" y="4" width="7" height="5" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
        <rect x="3" y="11" width="5" height="5" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
        <rect x="10" y="11" width="7" height="5" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
    analytics: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <rect x="1" y="8" width="3" height="8" rx="1" stroke="currentColor" strokeWidth="1.5" />
        <rect x="6" y="4" width="3" height="12" rx="1" stroke="currentColor" strokeWidth="1.5" />
        <rect x="11" y="1" width="3" height="15" rx="1" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
    settings: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <circle cx="9" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M9 1.5v2M9 14.5v2M1.5 9h2M14.5 9h2M3.7 3.7l1.4 1.4M12.9 12.9l1.4 1.4M3.7 14.3l1.4-1.4M12.9 5.1l1.4-1.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  };

  return icons[name] || icons.dashboard;
}

export default function SideMenu({ collapsed, activeKey = 'dashboard', onMenuClick }: SideMenuProps) {
  return (
    <aside className={`sidemenu ${collapsed ? 'collapsed' : ''}`}>
      <nav className="sidemenu-nav">
        {mockMenuItems.map((item) => (
          <button
            key={item.key}
            className={`sidemenu-item ${activeKey === item.key ? 'active' : ''}`}
            onClick={() => onMenuClick?.(item.key)}
            title={item.label}
          >
            <span className="sidemenu-icon">
              <MenuIcon name={item.icon} />
            </span>
            {!collapsed && <span className="sidemenu-label">{item.label}</span>}
            {!collapsed && activeKey === item.key && <span className="sidemenu-indicator" />}
          </button>
        ))}
      </nav>

      {!collapsed && (
        <div className="sidemenu-footer">
          <div className="sidemenu-footer-badge">
            <div className="footer-dot" />
            <span>系统运行正常</span>
          </div>
          <span className="footer-version">v1.0.0</span>
        </div>
      )}
    </aside>
  );
}
