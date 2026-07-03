# 月度计划页面规格

## 目的
员工创建、查看和提交月度工作计划。

## 路由
- 路径：/monthly-plan
- 组件：EmployeeMonthlyPlan.vue

## UI 元素
- 计划周期选择器（当前月份）
- 状态徽章（草稿/待审批/已通过/已拒绝）
- 目标列表及进度条
- 添加目标按钮
- 提交审批按钮
- 行内编辑目标

## 数据源
- monthlyPlans（按 currentUser.id 和当前周期过滤）

## 行为
- 草稿计划可编辑和提交
- 已通过计划为只读状态
- 提交后计划状态从 'draft' 变为 'pending'
- 进度从目标计算得出

## 场景
参见：specs/scenarios/monthly-plan.feature