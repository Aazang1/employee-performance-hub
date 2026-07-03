# 领导团队概览页面规格

## 目的
领导查看团队整体计划状态和统计数据。

## 路由
- 路径：/leader/overview
- 组件：TeamOverview.vue

## UI 元素
- 团队统计卡片（整体完成率、平均质量、变更率、延迟率）
- 团队成员列表及个人统计
- 月度计划状态分布（待审批/已通过/已拒绝）
- 进度趋势图表

## 数据源
- teamStats
- monthlyPlans
- teamMembers

## 行为
- 展示汇总的团队指标
- 点击成员查看详细统计
- 状态计数根据月度计划更新

## 场景
参见：specs/scenarios/leader-overview.feature