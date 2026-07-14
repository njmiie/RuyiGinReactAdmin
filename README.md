# RuyiGinReactAdmin

使用 Gin 框架和 React 框架开发的前后端分离的纯 AI 驱动的现代管理系统。

## 技术栈

| 层级 | 技术 |
|------|------|
| 前端框架 | React 19 + TypeScript |
| 构建工具 | Vite 8 |
| 后端框架 | Go/Gin（预留） |
| 数据 | Mock 数据驱动（前期），后端 API（后续） |
| 包管理 | npm |

## 项目结构

```
RuyiGinReactAdmin/
├── backend/          # Go/Gin 后端代码（预留）
├── frontend/         # React 前端代码
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/        # 布局组件
│   │   │   │   ├── AppLayout.tsx    # 主布局（粒子背景 + 光标辉光）
│   │   │   │   ├── TopNav.tsx       # 顶部导航
│   │   │   │   └── SideMenu.tsx     # 左侧菜单
│   │   │   └── ui/            # 通用 UI 组件
│   │   │       ├── StatCard.tsx     # 统计卡片（数字动画）
│   │   │       ├── SimpleChart.tsx  # 简易柱状图
│   │   │       ├── ActivityList.tsx # 活动列表/时间线
│   │   │       ├── ParticleBg.tsx   # Canvas 粒子背景
│   │   │       └── CursorGlow.tsx   # 光标辉光跟随
│   │   ├── pages/             # 页面
│   │   │   └── Dashboard.tsx       # 仪表盘首页
│   │   ├── mock/              # Mock 数据
│   │   │   └── dashboard.ts        # 仪表盘数据
│   │   ├── styles/            # 全局样式
│   │   │   ├── theme.css           # CSS 变量
│   │   │   └── globals.css         # 全局样式
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── index.html
│   ├── vite.config.ts
│   ├── tsconfig.json
│   └── package.json
└── .gitignore
```

## 主题

**如意国风科技蓝** —— 融合中国传统美学与现代科技感。

- 深蓝渐变背景 + 玻璃拟态面板
- 国风暖金点缀 + 光标辉光跟随
- Canvas 粒子动态背景 + 数字滚动动画
- Bento Grid 仪表盘布局

## 布局

- 顶部导航栏：60px 固定高度
- 左侧菜单栏：240px 固定宽度（可折叠至 64px）
- 内容区：自适应撑满全屏，超出可滚动

## 快速开始

```bash
# 进入前端目录
cd frontend

# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

## 设计约定

- 组件严格按功能和业务拆分，拒绝单文件堆砌
- 面板组件解耦：`.panel` 仅提供玻璃容器，子组件自带内边距
- 类型导入：接口使用 `import type`
- Mock 先行：前端独立开发，接口 mock 驱动
- 动画：cubic-bezier/easeOutExpo 缓动，0.3-0.5s 时长

## 许可证

MIT
