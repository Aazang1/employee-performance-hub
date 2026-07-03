# 登录页面规格

## 目的
用户认证并设置基于角色的访问权限。

## 路由
- 路径：/login
- 组件：Login.vue

## UI 元素
- 用户名输入框（必填）
- 密码输入框（必填）
- 角色选择器（员工 / 领导）
- 登录按钮

## 行为
- 登录成功：将 'userRole' 存入 localStorage，重定向到默认路由
- 员工默认：/workbench
- 领导默认：/leader/overview
- 登录失败：显示错误提示

## 场景
参见：specs/scenarios/login.feature