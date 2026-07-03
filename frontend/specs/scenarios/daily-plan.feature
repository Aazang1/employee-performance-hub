Feature: 每日计划管理

  Scenario: 员工查看今日任务
    Given 员工已登录
    When 员工导航到 "/daily-plan"
    Then 应选中今日日期
    And 应显示今日任务
    And 已完成任务应被勾选

  Scenario: 员工添加新任务
    Given 员工已登录
    When 员工点击"添加任务"
    And 员工填写任务表单（标题："代码评审"，预计工时：1，优先级："medium"）
    And 员工保存任务
    Then 新任务应出现在任务列表中
    And 任务状态应为"pending"

  Scenario: 员工完成任务
    Given 员工有一个待完成任务"用户列表开发"
    When 员工勾选完成复选框
    And 员工输入实际工时"3.5"
    Then 任务状态应变为"completed"
    And 实际工时应被记录

  Scenario: 员工编辑任务
    Given 员工有一个现有任务
    When 员工点击编辑
    And 员工将标题改为"更新后的任务标题"
    Then 任务标题应被更新

  Scenario: 任务完成统计
    Given 每日计划有5个任务，其中3个已完成
    When 计算统计数据时
    Then completedCount 应为 3
    And totalCount 应为 5
    And 完成率应为 60%