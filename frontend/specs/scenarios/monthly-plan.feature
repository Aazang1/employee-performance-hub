Feature: 月度计划管理

  Scenario: 员工查看已通过的月度计划
    Given 员工已登录
    And 员工有一个已通过的月度计划
    When 员工导航到 "/monthly-plan"
    Then 计划应显示进度条
    And 提交按钮应禁用

  Scenario: 员工提交草稿计划审批
    Given 员工已登录
    And 员工有一个带目标的草稿月度计划
    When 员工点击"提交审批"按钮
    Then 计划状态应从 "draft" 变为 "pending"
    And 计划应变为只读

  Scenario: 员工向草稿计划添加新目标
    Given 员工已登录
    And 员工有一个草稿月度计划
    When 员工点击"添加目标"
    And 员工输入目标标题"新功能开发"
    And 员工选择类型"key"和优先级"high"
    Then 新目标应出现在目标列表中

  Scenario: 从目标计算进度
    Given 月度计划有3个目标，进度分别为100%、50%、0%
    When 计算进度时
    Then 总进度应为50%