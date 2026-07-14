import './TopNav.css';

interface TopNavProps {
  onToggleSidebar?: () => void;
  sidebarCollapsed?: boolean;
}

export default function TopNav({ onToggleSidebar, sidebarCollapsed }: TopNavProps) {
  return (
    <header className="topnav">
      <div className="topnav-left">
        <button className="topnav-toggle" onClick={onToggleSidebar} title="收起/展开菜单">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <rect x="2" y="4" width="16" height="2" rx="1" fill="currentColor" />
            <rect x="2" y="9" width="16" height="2" rx="1" fill="currentColor" />
            <rect x="2" y="14" width="16" height="2" rx="1" fill="currentColor" />
          </svg>
        </button>
        <div className="topnav-brand">
          <span className="topnav-logo">🧧</span>
          <span className="topnav-title">如意管理系统</span>
        </div>
      </div>

      <div className="topnav-center">
        <div className="topnav-search">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="search-icon">
            <circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.5" />
            <path d="M11 11l3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <input type="text" placeholder="搜索功能、页面..." className="search-input" />
          <kbd className="search-kbd">Ctrl+K</kbd>
        </div>
      </div>

      <div className="topnav-right">
        <button className="topnav-action" title="通知">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M9 2a4 4 0 00-4 4v2.5l-1.5 3h11l-1.5-3V6a4 4 0 00-4-4z" stroke="currentColor" strokeWidth="1.5" />
            <path d="M6.5 14a2.5 2.5 0 004.8.6" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          <span className="topnav-badge">3</span>
        </button>
        <button className="topnav-action" title="主题">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <circle cx="9" cy="9" r="6.5" stroke="currentColor" strokeWidth="1.5" />
            <path d="M9 2.5a6.5 6.5 0 000 13V2.5z" fill="currentColor" opacity="0.3" />
          </svg>
        </button>
        <div className="topnav-user">
          <div className="user-avatar">大鹏</div>
          <span className="user-name">张大鹏</span>
        </div>
      </div>
    </header>
  );
}
