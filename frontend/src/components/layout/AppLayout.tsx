import { useState, useCallback } from 'react';
import TopNav from './TopNav';
import SideMenu from './SideMenu';
import './AppLayout.css';

interface AppLayoutProps {
  children: React.ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeMenu, setActiveMenu] = useState('dashboard');

  const handleToggleSidebar = useCallback(() => {
    setSidebarCollapsed((prev) => !prev);
  }, []);

  const handleMenuClick = useCallback((key: string) => {
    setActiveMenu(key);
  }, []);

  return (
    <div className="app-layout">
      <TopNav
        onToggleSidebar={handleToggleSidebar}
        sidebarCollapsed={sidebarCollapsed}
      />
      <SideMenu
        collapsed={sidebarCollapsed}
        activeKey={activeMenu}
        onMenuClick={handleMenuClick}
      />
      <main className={`app-content ${sidebarCollapsed ? 'content-expanded' : ''}`}>
        <div className="content-inner">
          {children}
        </div>
      </main>
    </div>
  );
}
