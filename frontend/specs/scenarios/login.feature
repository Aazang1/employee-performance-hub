Feature: 登录功能

  Scenario: 员工登录成功
    Given 登录页面已打开
    When 用户输入用户名 "zhangsan"
    And 用户输入密码 "password"
    And 用户选择角色 "employee"
    And 用户点击登录按钮
    Then localStorage 应包含 "userRole" = "employee"
    And 用户应被重定向到 "/workbench"

  Scenario: 领导登录成功
    Given 登录页面已打开
    When 用户输入用户名 "lizong"
    And 用户输入密码 "password"
    And 用户选择角色 "leader"
    And 用户点击登录按钮
    Then localStorage 应包含 "userRole" = "leader"
    And 用户应被重定向到 "/leader/overview"

  Scenario: 空凭证登录
    Given 登录页面已打开
    When 用户未输入凭证直接点击登录按钮
    Then 应显示错误提示信息

  Scenario: 未认证用户访问受保护路由
    Given localStorage 中没有 "userRole"
    When 用户导航到 "/workbench"
    Then 用户应被重定向到 "/login"