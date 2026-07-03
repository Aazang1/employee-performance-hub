# 团队工作计划管理系统 Agent 规则

## 代码风格规则
- 禁止在 TypeScript 中使用 `any` 类型（如果使用）
- 禁止使用 `// @ts-ignore` 注释
- 每个 Vue 组件最大文件大小：500 行
- 组件名称使用 PascalCase（如 `Workbench.vue`）
- 变量和函数名称使用 camelCase
- HTML 属性使用 kebab-case

## 框架规则
- 使用 Vue 3 Composition API 和 `<script setup>`
- 使用 Element Plus 组件构建 UI（el-button、el-table、el-form 等）
- 使用 Vue Router 进行导航
- 使用 vue-chartjs（基于 chart.js）绘制图表

## 文件结构规则
- 页面组件：src/views/
- 共享组件：src/components/
- 数据/模拟数据：src/data/
- 路由配置：src/router/index.js

## 安全规则
- 禁止在 localStorage 中存储密码
- 禁止在前端代码中暴露敏感 API 密钥
- 提交前验证所有用户输入
- 生产环境使用 HTTPS

## API/命令规则
- 禁止运行 `rm -rf`、`DROP TABLE` 或 `--force` 命令
- 除非必要，禁止直接从 `src/data/mockData.js` 导入
- 尽可能使用组合函数进行数据访问

## 测试规则
- 完成任务前必须运行 `npm run build`
- 必须验证组件渲染正确
- 代码变更后检查控制台错误

## 工作流规则
- 实现任何功能前先阅读 specs/
- 按照 Element Plus 设计指南实现 UI
- 确保所有页面响应式设计
- 变更后测试员工和领导两种角色

## 禁止模式
- 避免内联样式；在 `<style>` 块中使用 scoped 样式
- 避免全局状态突变；正确使用 reactive/ref
- 避免 props 层层传递；对深层嵌套组件使用 provide/inject