import { useState, useCallback } from 'react';
import TopNav from './TopNav';
import SideMenu from './SideMenu';
import ParticleBg from '../ui/ParticleBg';
import CursorGlow from '../ui/CursorGlow';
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
      {/* 粒子背景 */}
      <ParticleBg count={35} />

      {/* 光标辉光跟随 */}
      <CursorGlow />

      {/* 顶部导航 */}
      <TopNav
        onToggleSidebar={handleToggleSidebar}
        sidebarCollapsed={sidebarCollapsed}
      />

      {/* 左侧菜单 */}
      <SideMenu
        collapsed={sidebarCollapsed}
        activeKey={activeMenu}
        onMenuClick={handleMenuClick}
      />

      {/* 内容区 */}
      <main className={`app-content ${sidebarCollapsed ? 'content-expanded' : ''}`}>
        <div className="content-inner">
          {children}
        </div>
      </main>
    </div>
  );
}
