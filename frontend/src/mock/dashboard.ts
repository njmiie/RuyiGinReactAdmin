// ===== Dashboard Mock 数据 =====

export interface StatItem {
  id: string;
  title: string;
  value: string;
  trend: number;
  trendLabel: string;
  icon: string;
  color: string;
}

export interface ChartDataPoint {
  label: string;
  value: number;
}

export interface ActivityItem {
  id: string;
  user: string;
  action: string;
  target: string;
  time: string;
  avatar: string;
}

export const mockStats: StatItem[] = [
  {
    id: '1',
    title: '总用户数',
    value: '12,846',
    trend: 12.5,
    trendLabel: '较上月',
    icon: 'users',
    color: '#3b82f6',
  },
  {
    id: '2',
    title: '活跃订单',
    value: '3,297',
    trend: 8.2,
    trendLabel: '较上月',
    icon: 'orders',
    color: '#06b6d4',
  },
  {
    id: '3',
    title: '总收入',
    value: '¥892,450',
    trend: -3.1,
    trendLabel: '较上月',
    icon: 'revenue',
    color: '#c9a96e',
  },
  {
    id: '4',
    title: '转化率',
    value: '23.6%',
    trend: 5.8,
    trendLabel: '较上月',
    icon: 'conversion',
    color: '#a78bfa',
  },
];

export const mockChartData: ChartDataPoint[] = [
  { label: '周一', value: 420 },
  { label: '周二', value: 380 },
  { label: '周三', value: 520 },
  { label: '周四', value: 490 },
  { label: '周五', value: 610 },
  { label: '周六', value: 340 },
  { label: '周日', value: 280 },
];

export const mockActivities: ActivityItem[] = [
  {
    id: '1',
    user: '张明',
    action: '创建了新订单',
    target: '#ORD-20240714-001',
    time: '2 分钟前',
    avatar: 'ZM',
  },
  {
    id: '2',
    user: '李华',
    action: '更新了产品信息',
    target: '如意茶具套装',
    time: '15 分钟前',
    avatar: 'LH',
  },
  {
    id: '3',
    user: '王芳',
    action: '提交了审核申请',
    target: '供应商资质审核',
    time: '32 分钟前',
    avatar: 'WF',
  },
  {
    id: '4',
    user: '陈伟',
    action: '导出了报表',
    target: '2024年Q2销售报表',
    time: '1 小时前',
    avatar: 'CW',
  },
  {
    id: '5',
    user: '赵静',
    action: '修改了权限设置',
    target: '运营组角色权限',
    time: '2 小时前',
    avatar: 'ZJ',
  },
];

export const mockMenuItems = [
  { key: 'dashboard', label: '仪表盘', icon: 'dashboard' },
  { key: 'users', label: '用户管理', icon: 'users' },
  { key: 'orders', label: '订单管理', icon: 'orders' },
  { key: 'products', label: '商品管理', icon: 'products' },
  { key: 'analytics', label: '数据分析', icon: 'analytics' },
  { key: 'settings', label: '系统设置', icon: 'settings' },
];
