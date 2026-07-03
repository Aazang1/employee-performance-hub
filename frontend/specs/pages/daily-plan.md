# 每日计划页面规格

## 目的
员工管理每日任务并追踪时间。

## 路由
- 路径：/daily-plan
- 组件：EmployeeDailyPlan.vue

## UI 元素
- 日期选择器/日历
- 任务列表（支持拖拽排序）
- 添加任务按钮
- 任务表单（标题、预计工时、优先级、关联目标）
- 时间追踪（实际工时输入）
- 完成复选框

## 数据源
- dailyPlans
- planLibrary
- monthlyPlans（用于目标选项）

## 行为
- 任务可添加、编辑、完成
- 每个任务可追踪实际工时
- 任务可关联到月度计划目标
- 已完成任务显示勾选状态和实际工时

## 场景
参见：specs/scenarios/daily-plan.feature