# 团队工作计划管理系统前端

## 项目简介
本项目是一个基于 Vue 3 和 Vite 构建的团队工作计划管理系统前端，用于演示员工与领导两个角色在工作计划管理场景下的核心流程。

项目主要通过 Harness 和 SDD（Specification-Driven Development，规格驱动开发）的方式推进，并以 vibe coding 的形式快速完成需求拆解、页面实现与交互串联。因此，这个仓库更适合作为一个面向演示、验证和流程实践的前端 demo，而不是一个已经完成后端集成和生产化治理的完整业务系统。

当前实现以本地模拟数据为主，覆盖了登录、员工计划管理、成果提交、领导审批与团队看板等页面，适合作为原型验证、界面演示和前端开发基线。

## 技术栈
- Vue 3
- Vite
- Vue Router
- Element Plus
- Chart.js
- vue-chartjs

## 功能概览
### 员工侧
- 登录并进入个人工作台
- 查看月度计划进度与个人统计
- 创建、编辑、提交月度计划
- 管理每日任务、记录预计工时与实际工时
- 提交阶段性成果
- 查看计划变更历史

### 领导侧
- 查看团队概览与成员统计
- 审批月度计划与变更申请
- 评审员工成果
- 查看团队仪表盘
- 查看团队日程安排

## 角色与访问范围
| 角色 | 说明 | 默认进入页面 |
| --- | --- | --- |
| employee | 员工角色 | `/workbench` |
| leader | 领导角色 | `/leader/overview` |

当前路由守卫会通过 `localStorage` 中的 `userRole` 判断是否已登录；未登录用户访问业务页面时会被重定向到 `/login`。

## 页面路由
| 路径 | 页面说明 |
| --- | --- |
| `/login` | 登录页 |
| `/workbench` | 员工工作台 |
| `/monthly-plan` | 月度计划 |
| `/daily-plan` | 每日计划 |
| `/result-submit` | 成果提交 |
| `/change-history` | 变更历史 |
| `/leader/overview` | 团队概览 |
| `/leader/approval` | 审批中心 |
| `/leader/review` | 成果评审 |
| `/leader/dashboard` | 团队仪表盘 |
| `/leader/schedule` | 团队日程 |

## 项目结构
```text
frontend/
├── public/                  静态资源
├── specs/                   产品规格与场景说明
│   ├── pages/               页面规格
│   ├── scenarios/           业务场景
│   └── system.md            系统级说明
├── src/
│   ├── assets/              全局样式与静态资源
│   ├── components/          复用组件
│   ├── data/                模拟数据
│   ├── router/              路由配置
│   └── views/               页面视图
├── package.json
└── vite.config.js
```

## 本地开发
### 环境要求
- Node.js：`^22.18.0 || >=24.12.0`
- npm：建议使用与当前 Node 版本匹配的 npm

### 安装依赖
```bash
npm install
```

### 启动开发环境
```bash
npm run dev
```

### 生产构建
```bash
npm run build
```

### 本地预览构建结果
```bash
npm run preview
```

## 数据说明
当前项目使用 `src/data/mockData.js` 中的模拟数据驱动界面，主要包括：
- 当前员工与领导用户信息
- 月度计划数据
- 每日计划与任务数据
- 成果提交数据
- 变更历史数据
- 审批中心待办数据
- 团队统计与成员数据

这意味着当前版本更偏向静态演示和交互原型，尚未接入真实后端接口。

## 规格文档位置
如果需要继续扩展功能，建议优先阅读 `specs/` 目录中的文档：
- `specs/system.md`：系统概览、角色权限、数据模型、业务规则
- `specs/pages/`：页面级功能说明
- `specs/scenarios/`：业务场景与流程描述

## 当前实现特点
- 使用 Vue Router 管理页面导航
- 使用 Element Plus 构建主要表单和数据展示界面
- 使用 Chart.js 和 vue-chartjs 展示统计与趋势图表
- 使用本地存储模拟登录态与角色切换

## 已知限制
- 当前未接入真实认证系统
- 当前未接入后端 API，数据刷新后不会持久化
- 权限控制以前端演示逻辑为主，不适用于生产安全场景
- 测试脚本尚未在 `package.json` 中提供，当前主要通过构建验证可用性

## 后续建议
- 接入真实登录与权限系统
- 将 `mockData` 替换为 API 请求与状态管理方案
- 增加表单校验、异常处理和空状态覆盖
- 补充自动化测试与接口联调文档
