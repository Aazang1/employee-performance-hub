# 员工工作台页面规格

## 目的
员工主仪表盘，展示计划进度和快捷操作。

## 路由
- 路径：/workbench
- 组件：Workbench.vue

## UI 元素
- 用户信息卡片（姓名、角色、部门）
- 月度计划进度图表
- 今日任务列表
- 快捷操作按钮（跳转到月度计划、每日计划、提交成果）
- 统计卡片（月度完成率、质量分数、变更次数）

## 数据源
- currentUser（来自 mockData）
- monthlyPlans（按 currentUser.id 过滤）
- dailyPlans（按今日日期过滤）
- employeeStats

## 行为
- 显示用户月度计划目标的汇总进度
- 显示今日已完成与待完成任务
- 链接跳转到对应页面

## 场景
参见：specs/scenarios/workbench.feature