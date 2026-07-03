# 团队工作计划管理系统

## 概述
基于 Vue 3 的团队工作计划管理系统，支持员工和领导两种角色视图。

## 角色与权限
| 角色 | 可访问页面 |
|------|-----------|
| employee（员工） | 工作台、月度计划、每日计划、成果提交、变更历史 |
| leader（领导） | 团队概览、审批中心、成果评审、团队仪表盘、团队日程 |

## 页面结构
```
/
├── /login                    → Login.vue
├── /workbench                → EmployeeWorkbench.vue
├── /monthly-plan             → EmployeeMonthlyPlan.vue
├── /daily-plan               → EmployeeDailyPlan.vue
├── /result-submit            → EmployeeResultSubmit.vue
├── /change-history           → ChangeHistory.vue
└── /leader/
    ├── /overview             → TeamOverview.vue
    ├── /approval             → ApprovalCenter.vue
    ├── /review               → ResultReview.vue
    ├── /dashboard            → TeamDashboard.vue
    └── /schedule             → TeamScheduleDashboard.vue
```

## 数据模型
- **MonthlyPlan（月度计划）**: id, userId, userName, cycle, status, targets[], totalProgress
- **DailyPlan（每日计划）**: id, date, tasks[], completedCount, totalCount
- **Task（任务）**: id, title, targetId, estimatedHours, actualHours, status, priority
- **Result（成果）**: id, planId, targetId, completionRate, description, status, qualityScore
- **ChangeHistory（变更历史）**: id, planId, version, changeDate, changeReason, status

## 边界与规则
- 认证：localStorage 存储 'userRole'，未登录时重定向到 /login
- 月度计划状态流转：draft（草稿）→ pending（待审批）→ approved/rejected（通过/拒绝）
- 成果状态流转：pending（待评审）→ approved/rejected（通过/拒绝）

## 入门指南
- 页面规格：specs/pages/
- 共享组件：specs/components/
- 数据模型：specs/models/