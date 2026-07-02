export const currentUser = {
  id: 1,
  name: '张三',
  role: 'employee',
  department: '研发部',
  position: '前端工程师'
}

export const leaderUser = {
  id: 100,
  name: '李总',
  role: 'leader',
  department: '研发部',
  position: '技术总监'
}

export const monthlyPlans = [
  {
    id: 1,
    userId: 1,
    userName: '张三',
    cycle: '2026-07',
    status: 'approved',
    createdAt: '2026-07-01',
    approvedAt: '2026-07-02',
    approver: '李总',
    targets: [
      { id: 1, title: '完成用户管理模块开发', type: 'key', progress: 85, priority: 'high' },
      { id: 2, title: '优化系统性能', type: 'key', progress: 60, priority: 'medium' },
      { id: 3, title: '代码review', type: 'regular', progress: 100, priority: 'low' }
    ],
    totalProgress: 81.7
  },
  {
    id: 2,
    userId: 2,
    userName: '李四',
    cycle: '2026-07',
    status: 'approved',
    createdAt: '2026-07-01',
    approvedAt: '2026-07-02',
    approver: '李总',
    targets: [
      { id: 1, title: '完成订单系统重构', type: 'key', progress: 70, priority: 'high' },
      { id: 2, title: '编写接口文档', type: 'regular', progress: 90, priority: 'medium' }
    ],
    totalProgress: 80
  },
  {
    id: 3,
    userId: 3,
    userName: '王五',
    cycle: '2026-07',
    status: 'pending',
    createdAt: '2026-07-03',
    targets: [
      { id: 1, title: '数据库优化', type: 'key', progress: 0, priority: 'high' },
      { id: 2, title: '性能测试', type: 'key', progress: 0, priority: 'medium' }
    ],
    totalProgress: 0
  }
]

export const dailyPlans = [
  { id: 1, date: '2026-07-01', tasks: [
    { id: 1, title: '需求分析', targetId: 1, estimatedHours: 3, actualHours: 3, status: 'completed', priority: 'high' },
    { id: 2, title: '技术方案设计', targetId: 1, estimatedHours: 3, actualHours: 2.5, status: 'completed', priority: 'high' }
  ], completedCount: 2, totalCount: 2 },
  { id: 2, date: '2026-07-02', tasks: [
    { id: 1, title: '用户列表页面开发', targetId: 1, estimatedHours: 4, actualHours: 3.5, status: 'completed', priority: 'high' },
    { id: 2, title: '性能测试', targetId: 2, estimatedHours: 2, actualHours: 2.5, status: 'completed', priority: 'medium' },
    { id: 3, title: '代码review', targetId: 3, estimatedHours: 1, actualHours: 1, status: 'completed', priority: 'low' }
  ], completedCount: 3, totalCount: 3 },
  { id: 3, date: '2026-07-03', tasks: [
    { id: 1, title: '用户详情页面开发', targetId: 1, estimatedHours: 4, actualHours: 2, status: 'completed', priority: 'high' },
    { id: 2, title: '接口联调', targetId: 1, estimatedHours: 3, actualHours: 0, status: 'pending', priority: 'high' },
    { id: 3, title: '文档编写', targetId: 2, estimatedHours: 2, actualHours: 0, status: 'pending', priority: 'medium' }
  ], completedCount: 1, totalCount: 3 },
  { id: 4, date: '2026-07-04', tasks: [
    { id: 1, title: '前端页面开发', targetId: 1, estimatedHours: 6, actualHours: 0, status: 'pending', priority: 'high' },
    { id: 2, title: '单元测试', targetId: 2, estimatedHours: 2, actualHours: 0, status: 'pending', priority: 'medium' }
  ], completedCount: 0, totalCount: 2 },
  { id: 5, date: '2026-07-05', tasks: [
    { id: 1, title: 'Bug修复', targetId: 1, estimatedHours: 4, actualHours: 4, status: 'completed', priority: 'high' },
    { id: 2, title: '代码优化', targetId: 2, estimatedHours: 2, actualHours: 1, status: 'completed', priority: 'medium' }
  ], completedCount: 2, totalCount: 2 },
  { id: 6, date: '2026-07-06', tasks: [
    { id: 1, title: '系统集成测试', targetId: 1, estimatedHours: 6, actualHours: 4, status: 'completed', priority: 'high' }
  ], completedCount: 1, totalCount: 1 },
  { id: 7, date: '2026-07-07', tasks: [
    { id: 1, title: '部署上线', targetId: 1, estimatedHours: 3, actualHours: 0, status: 'pending', priority: 'high' }
  ], completedCount: 0, totalCount: 1 },
  { id: 8, date: '2026-07-08', tasks: [
    { id: 1, title: '用户反馈处理', targetId: 1, estimatedHours: 4, actualHours: 0, status: 'pending', priority: 'medium' }
  ], completedCount: 0, totalCount: 1 },
  { id: 9, date: '2026-07-10', tasks: [
    { id: 1, title: '性能优化', targetId: 2, estimatedHours: 6, actualHours: 0, status: 'pending', priority: 'high' },
    { id: 2, title: '代码重构', targetId: 1, estimatedHours: 4, actualHours: 0, status: 'pending', priority: 'medium' }
  ], completedCount: 0, totalCount: 2 },
  { id: 10, date: '2026-07-12', tasks: [
    { id: 1, title: '需求评审', targetId: 1, estimatedHours: 2, actualHours: 2, status: 'completed', priority: 'high' }
  ], completedCount: 1, totalCount: 1 },
  { id: 11, date: '2026-07-15', tasks: [
    { id: 1, title: '技术分享', targetId: 3, estimatedHours: 1, actualHours: 0, status: 'pending', priority: 'low' }
  ], completedCount: 0, totalCount: 1 }
]

export const results = [
  {
    id: 1,
    planId: 1,
    targetId: 1,
    userId: 1,
    userName: '张三',
    submitDate: '2026-07-02',
    completionRate: 85,
    description: '已完成用户列表、新增、编辑功能开发，正在进行接口联调',
    attachments: ['设计文档.pdf', '截图.png'],
    status: 'pending',
    qualityScore: null,
    reviewComment: null
  },
  {
    id: 2,
    planId: 1,
    targetId: 2,
    userId: 1,
    userName: '张三',
    submitDate: '2026-07-02',
    completionRate: 60,
    description: '已完成初步性能分析，正在优化关键接口',
    attachments: ['性能报告.pdf'],
    status: 'pending',
    qualityScore: null,
    reviewComment: null
  },
  {
    id: 3,
    planId: 2,
    targetId: 1,
    userId: 2,
    userName: '李四',
    submitDate: '2026-07-02',
    completionRate: 70,
    description: '订单系统核心模块已重构完成',
    attachments: [],
    status: 'approved',
    qualityScore: 4,
    reviewComment: '完成质量较高，继续保持'
  }
]

export const changeHistory = [
  {
    id: 1,
    planId: 1,
    planName: '7月工作计划',
    version: 'v2',
    changeDate: '2026-07-05',
    changeReason: '需求变更',
    changedFields: ['目标2: 新增性能优化指标'],
    approver: '李总',
    approveComment: '同意变更',
    status: 'approved'
  },
  {
    id: 2,
    planId: 3,
    planName: '7月工作计划',
    version: 'v2',
    changeDate: '2026-07-03',
    changeReason: '资源调整',
    changedFields: ['目标1: 优先级调整为高'],
    approver: '',
    approveComment: '',
    status: 'pending'
  }
]

export const pendingApprovals = [
  {
    id: 1,
    type: 'monthly_plan',
    title: '王五7月工作计划',
    applicant: '王五',
    applyDate: '2026-07-03',
    status: 'pending',
    details: {
      cycle: '2026-07',
      targets: [
        { title: '数据库优化', type: 'key', priority: 'high' },
        { title: '性能测试', type: 'key', priority: 'medium' }
      ]
    }
  },
  {
    id: 2,
    type: 'change_request',
    title: '王五计划变更申请',
    applicant: '王五',
    applyDate: '2026-07-03',
    status: 'pending',
    details: {
      planName: '7月工作计划',
      version: 'v2',
      changeReason: '资源调整',
      changedFields: ['目标1: 优先级调整为高']
    }
  }
]

export const employeeStats = {
  monthlyCompletionRate: 81.7,
  dailyCompletionRate: 100,
  qualityScore: 4.2,
  changeCount: 1,
  delayCount: 0,
  trendData: [75, 80, 85, 78, 82, 88, 81.7]
}

export const planLibrary = [
  { id: 1, title: '撰写周报', duration: 0.5, targetId: null, category: 'routine' },
  { id: 2, title: '代码review', duration: 1, targetId: 3, category: 'quality' },
  { id: 3, title: '用户列表页面开发', duration: 4, targetId: 1, category: 'development' },
  { id: 4, title: '用户详情页面开发', duration: 4, targetId: 1, category: 'development' },
  { id: 5, title: '接口联调', duration: 3, targetId: 1, category: 'development' },
  { id: 6, title: '性能测试', duration: 2, targetId: 2, category: 'testing' },
  { id: 7, title: '单元测试', duration: 2, targetId: 2, category: 'testing' },
  { id: 8, title: 'Bug修复-登录模块', duration: 4, targetId: 1, category: 'bugfix' },
  { id: 9, title: '技术分享', duration: 1, targetId: null, category: 'learning' },
  { id: 10, title: '需求评审会议', duration: 2, targetId: 1, category: 'meeting' },
  { id: 11, title: '文档编写', duration: 2, targetId: 2, category: 'documentation' },
  { id: 12, title: '系统部署', duration: 1, targetId: 1, category: 'operations' },
  { id: 13, title: '客户需求沟通', duration: 2, targetId: 1, category: 'communication' },
  { id: 14, title: '代码重构', duration: 4, targetId: 1, category: 'development' },
  { id: 15, title: '数据库优化', duration: 4, targetId: 2, category: 'optimization' }
]

export const timeBlocks = [
  { value: 0.5, label: '0.5h' },
  { value: 1, label: '1h' },
  { value: 2, label: '2h' },
  { value: 4, label: '4h' },
  { value: 4, label: '0.5天' },
  { value: 8, label: '1天' }
]

export const teamMembers = [
  { id: 1, name: '张三', position: '前端工程师', avatarColor: '#4a6cf7' },
  { id: 2, name: '李四', position: '后端工程师', avatarColor: '#67c23a' },
  { id: 3, name: '王五', position: '测试工程师', avatarColor: '#e6a23c' },
  { id: 4, name: '赵六', position: '产品经理', avatarColor: '#f56c6c' },
  { id: 5, name: '孙七', position: 'UI设计师', avatarColor: '#909399' },
  { id: 6, name: '周八', position: '运维工程师', avatarColor: '#9b59b6' }
]

export const teamScheduleTasks = [
  { id: 1, memberId: 1, employeeName: '张三', title: 'M-支付模块开发', date: '2026-07-01', startHour: 9, duration: 4, priority: 'high', project: 'payment', confirmed: true, overdue: false, progress: 70, note: '月计划关联任务', isPrivate: false },
  { id: 2, memberId: 1, employeeName: '张三', title: '代码Review', date: '2026-07-01', startHour: 14, duration: 1.5, priority: 'medium', project: 'payment', confirmed: true, overdue: false, progress: 100, note: '', isPrivate: false },
  { id: 3, memberId: 1, employeeName: '张三', title: '每日站会', date: '2026-07-01', startHour: 10, duration: 0.5, priority: 'low', project: '', confirmed: true, overdue: false, progress: 100, note: '', isPrivate: false },
  { id: 4, memberId: 1, employeeName: '张三', title: 'M-支付模块开发', date: '2026-07-02', startHour: 9, duration: 4, priority: 'high', project: 'payment', confirmed: true, overdue: false, progress: 85, note: '月计划关联任务', isPrivate: false },
  { id: 5, memberId: 1, employeeName: '张三', title: '线上bug修复', date: '2026-07-02', startHour: 14, duration: 2, priority: 'high', project: '', confirmed: false, overdue: false, progress: 0, note: '临时任务', isPrivate: false },
  { id: 6, memberId: 1, employeeName: '张三', title: 'M-支付模块开发', date: '2026-07-03', startHour: 9, duration: 4, priority: 'high', project: 'payment', confirmed: true, overdue: false, progress: 90, note: '月计划关联任务', isPrivate: false },
  { id: 7, memberId: 1, employeeName: '张三', title: '联调登录接口', date: '2026-07-03', startHour: 14, duration: 3, priority: 'high', project: 'user', confirmed: true, overdue: false, progress: 60, note: '', isPrivate: false },
  { id: 8, memberId: 1, employeeName: '张三', title: 'M-支付模块开发', date: '2026-07-04', startHour: 9, duration: 4, priority: 'high', project: 'payment', confirmed: true, overdue: false, progress: 95, note: '月计划关联任务', isPrivate: false },
  { id: 9, memberId: 1, employeeName: '张三', title: '代码Review', date: '2026-07-04', startHour: 14, duration: 2, priority: 'medium', project: '', confirmed: true, overdue: false, progress: 100, note: '', isPrivate: false },
  { id: 10, memberId: 1, employeeName: '张三', title: '撰写周报', date: '2026-07-04', startHour: 17, duration: 0.5, priority: 'low', project: '', confirmed: false, overdue: false, progress: 0, note: '', isPrivate: false },
  { id: 11, memberId: 1, employeeName: '张三', title: 'M-支付模块测试', date: '2026-07-05', startHour: 9, duration: 5, priority: 'high', project: 'payment', confirmed: true, overdue: false, progress: 50, note: '月计划关联任务', isPrivate: false },
  { id: 12, memberId: 1, employeeName: '张三', title: '需求评审', date: '2026-07-05', startHour: 15, duration: 2, priority: 'medium', project: '', confirmed: true, overdue: false, progress: 100, note: '', isPrivate: false },
  { id: 13, memberId: 1, employeeName: '张三', title: '加班-上线支持', date: '2026-07-06', startHour: 9, duration: 4, priority: 'high', project: 'payment', confirmed: true, overdue: false, progress: 100, note: '周末加班', isPrivate: false },

  { id: 14, memberId: 2, employeeName: '李四', title: 'M-订单系统重构', date: '2026-07-01', startHour: 9, duration: 5, priority: 'high', project: 'order', confirmed: true, overdue: false, progress: 65, note: '月计划关联任务', isPrivate: false },
  { id: 15, memberId: 2, employeeName: '李四', title: '每日站会', date: '2026-07-01', startHour: 10, duration: 0.5, priority: 'low', project: '', confirmed: true, overdue: false, progress: 100, note: '', isPrivate: false },
  { id: 16, memberId: 2, employeeName: '李四', title: '接口文档编写', date: '2026-07-01', startHour: 15, duration: 2, priority: 'medium', project: 'order', confirmed: true, overdue: false, progress: 80, note: '', isPrivate: false },
  { id: 17, memberId: 2, employeeName: '李四', title: 'M-订单系统重构', date: '2026-07-02', startHour: 9, duration: 5, priority: 'high', project: 'order', confirmed: true, overdue: false, progress: 75, note: '月计划关联任务', isPrivate: false },
  { id: 18, memberId: 2, employeeName: '李四', title: '联调登录接口', date: '2026-07-02', startHour: 14, duration: 3, priority: 'high', project: 'user', confirmed: true, overdue: false, progress: 60, note: '', isPrivate: false },
  { id: 19, memberId: 2, employeeName: '李四', title: 'M-订单系统重构', date: '2026-07-03', startHour: 9, duration: 6, priority: 'high', project: 'order', confirmed: true, overdue: false, progress: 85, note: '月计划关联任务', isPrivate: false },
  { id: 20, memberId: 2, employeeName: '李四', title: '代码Review', date: '2026-07-03', startHour: 16, duration: 1, priority: 'medium', project: '', confirmed: true, overdue: false, progress: 100, note: '', isPrivate: false },
  { id: 21, memberId: 2, employeeName: '李四', title: 'M-订单系统重构', date: '2026-07-04', startHour: 9, duration: 6, priority: 'high', project: 'order', confirmed: true, overdue: false, progress: 90, note: '月计划关联任务', isPrivate: false },
  { id: 22, memberId: 2, employeeName: '李四', title: '数据库优化', date: '2026-07-04', startHour: 16, duration: 1, priority: 'medium', project: '', confirmed: true, overdue: false, progress: 100, note: '', isPrivate: false },
  { id: 23, memberId: 2, employeeName: '李四', title: 'M-订单系统测试', date: '2026-07-05', startHour: 9, duration: 6, priority: 'high', project: 'order', confirmed: true, overdue: false, progress: 40, note: '月计划关联任务', isPrivate: false },
  { id: 24, memberId: 2, employeeName: '李四', title: '需求评审', date: '2026-07-05', startHour: 16, duration: 1, priority: 'medium', project: '', confirmed: true, overdue: false, progress: 100, note: '', isPrivate: false },
  { id: 25, memberId: 2, employeeName: '李四', title: '加班-上线支持', date: '2026-07-06', startHour: 9, duration: 4, priority: 'high', project: 'order', confirmed: true, overdue: false, progress: 100, note: '周末加班', isPrivate: false },

  { id: 26, memberId: 3, employeeName: '王五', title: 'M-功能测试', date: '2026-07-01', startHour: 9, duration: 6, priority: 'high', project: 'payment', confirmed: true, overdue: false, progress: 70, note: '月计划关联任务', isPrivate: false },
  { id: 27, memberId: 3, employeeName: '王五', title: '每日站会', date: '2026-07-01', startHour: 10, duration: 0.5, priority: 'low', project: '', confirmed: true, overdue: false, progress: 100, note: '', isPrivate: false },
  { id: 28, memberId: 3, employeeName: '王五', title: 'Bug修复验证', date: '2026-07-01', startHour: 16, duration: 1.5, priority: 'medium', project: '', confirmed: true, overdue: false, progress: 100, note: '', isPrivate: false },
  { id: 29, memberId: 3, employeeName: '王五', title: 'M-功能测试', date: '2026-07-02', startHour: 9, duration: 7, priority: 'high', project: 'payment', confirmed: true, overdue: false, progress: 85, note: '月计划关联任务', isPrivate: false },
  { id: 30, memberId: 3, employeeName: '王五', title: '用例评审', date: '2026-07-02', startHour: 17, duration: 0.5, priority: 'medium', project: '', confirmed: true, overdue: false, progress: 100, note: '', isPrivate: false },
  { id: 31, memberId: 3, employeeName: '王五', title: 'M-回归测试', date: '2026-07-03', startHour: 9, duration: 7, priority: 'high', project: 'order', confirmed: true, overdue: false, progress: 50, note: '月计划关联任务', isPrivate: false },
  { id: 32, memberId: 3, employeeName: '王五', title: '线上bug验证', date: '2026-07-03', startHour: 17, duration: 0.5, priority: 'high', project: '', confirmed: true, overdue: false, progress: 100, note: '', isPrivate: false },
  { id: 33, memberId: 3, employeeName: '王五', title: 'M-回归测试', date: '2026-07-04', startHour: 9, duration: 6, priority: 'high', project: 'order', confirmed: true, overdue: false, progress: 70, note: '月计划关联任务', isPrivate: false },
  { id: 34, memberId: 3, employeeName: '王五', title: '测试报告整理', date: '2026-07-04', startHour: 16, duration: 1.5, priority: 'medium', project: '', confirmed: true, overdue: false, progress: 100, note: '', isPrivate: false },
  { id: 35, memberId: 3, employeeName: '王五', title: 'M-性能测试', date: '2026-07-05', startHour: 9, duration: 6, priority: 'high', project: '', confirmed: true, overdue: false, progress: 30, note: '月计划关联任务', isPrivate: false },
  { id: 36, memberId: 3, employeeName: '王五', title: '需求评审', date: '2026-07-05', startHour: 16, duration: 1, priority: 'medium', project: '', confirmed: true, overdue: false, progress: 100, note: '', isPrivate: false },

  { id: 37, memberId: 4, employeeName: '赵六', title: 'M-需求文档编写', date: '2026-07-01', startHour: 9, duration: 4, priority: 'high', project: 'payment', confirmed: true, overdue: false, progress: 80, note: '月计划关联任务', isPrivate: false },
  { id: 38, memberId: 4, employeeName: '赵六', title: '每日站会', date: '2026-07-01', startHour: 10, duration: 0.5, priority: 'low', project: '', confirmed: true, overdue: false, progress: 100, note: '', isPrivate: false },
  { id: 39, memberId: 4, employeeName: '赵六', title: '客户沟通', date: '2026-07-01', startHour: 14, duration: 2, priority: 'medium', project: '', confirmed: true, overdue: false, progress: 100, note: '', isPrivate: false },
  { id: 40, memberId: 4, employeeName: '赵六', title: '需求评审', date: '2026-07-02', startHour: 10, duration: 2, priority: 'high', project: '', confirmed: true, overdue: false, progress: 100, note: '', isPrivate: false },
  { id: 41, memberId: 4, employeeName: '赵六', title: 'M-绘制原型V2', date: '2026-07-02', startHour: 13, duration: 3, priority: 'high', project: 'payment', confirmed: true, overdue: false, progress: 90, note: '月计划关联任务', isPrivate: false },
  { id: 42, memberId: 4, employeeName: '赵六', title: '●●●', date: '2026-07-02', startHour: 17, duration: 1, priority: 'medium', project: '', confirmed: true, overdue: false, progress: 100, note: '私密事务', isPrivate: true },
  { id: 43, memberId: 4, employeeName: '赵六', title: 'M-竞品分析', date: '2026-07-03', startHour: 9, duration: 3, priority: 'high', project: 'order', confirmed: true, overdue: false, progress: 70, note: '月计划关联任务', isPrivate: false },
  { id: 44, memberId: 4, employeeName: '赵六', title: '客户紧急回访', date: '2026-07-03', startHour: 14, duration: 2, priority: 'high', project: '', confirmed: false, overdue: false, progress: 0, note: '突发任务', isPrivate: false },
  { id: 45, memberId: 4, employeeName: '赵六', title: 'M-需求文档编写', date: '2026-07-04', startHour: 9, duration: 4, priority: 'high', project: 'order', confirmed: true, overdue: false, progress: 85, note: '月计划关联任务', isPrivate: false },
  { id: 46, memberId: 4, employeeName: '赵六', title: '日报汇总', date: '2026-07-04', startHour: 14, duration: 1, priority: 'low', project: '', confirmed: true, overdue: false, progress: 100, note: '', isPrivate: false },
  { id: 47, memberId: 4, employeeName: '赵六', title: '周会准备', date: '2026-07-04', startHour: 16, duration: 1.5, priority: 'medium', project: '', confirmed: true, overdue: false, progress: 100, note: '', isPrivate: false },
  { id: 48, memberId: 4, employeeName: '赵六', title: 'M-产品评审', date: '2026-07-05', startHour: 10, duration: 2, priority: 'high', project: '', confirmed: true, overdue: false, progress: 100, note: '月计划关联任务', isPrivate: false },

  { id: 49, memberId: 5, employeeName: '孙七', title: 'M-界面设计', date: '2026-07-01', startHour: 9, duration: 5, priority: 'high', project: 'payment', confirmed: true, overdue: false, progress: 75, note: '月计划关联任务', isPrivate: false },
  { id: 50, memberId: 5, employeeName: '孙七', title: '每日站会', date: '2026-07-01', startHour: 10, duration: 0.5, priority: 'low', project: '', confirmed: true, overdue: false, progress: 100, note: '', isPrivate: false },
  { id: 51, memberId: 5, employeeName: '孙七', title: '设计稿评审', date: '2026-07-01', startHour: 15, duration: 2, priority: 'medium', project: '', confirmed: true, overdue: false, progress: 100, note: '', isPrivate: false },
  { id: 52, memberId: 5, employeeName: '孙七', title: 'M-界面设计', date: '2026-07-02', startHour: 9, duration: 5, priority: 'high', project: 'payment', confirmed: true, overdue: false, progress: 85, note: '月计划关联任务', isPrivate: false },
  { id: 53, memberId: 5, employeeName: '孙七', title: '图标设计', date: '2026-07-02', startHour: 15, duration: 2, priority: 'medium', project: '', confirmed: true, overdue: false, progress: 90, note: '', isPrivate: false },
  { id: 54, memberId: 5, employeeName: '孙七', title: 'M-交互设计', date: '2026-07-03', startHour: 9, duration: 4, priority: 'high', project: 'order', confirmed: true, overdue: false, progress: 60, note: '月计划关联任务', isPrivate: false },
  { id: 55, memberId: 5, employeeName: '孙七', title: '设计规范整理', date: '2026-07-03', startHour: 14, duration: 2, priority: 'medium', project: '', confirmed: true, overdue: false, progress: 100, note: '', isPrivate: false },
  { id: 56, memberId: 5, employeeName: '孙七', title: 'M-交互设计', date: '2026-07-04', startHour: 9, duration: 5, priority: 'high', project: 'order', confirmed: true, overdue: false, progress: 80, note: '月计划关联任务', isPrivate: false },
  { id: 57, memberId: 5, employeeName: '孙七', title: '设计稿交付', date: '2026-07-04', startHour: 15, duration: 2, priority: 'medium', project: '', confirmed: true, overdue: false, progress: 100, note: '', isPrivate: false },
  { id: 58, memberId: 5, employeeName: '孙七', title: '●●●', date: '2026-07-05', startHour: 9, duration: 4, priority: 'medium', project: '', confirmed: true, overdue: false, progress: 100, note: '私密事务', isPrivate: true },

  { id: 59, memberId: 6, employeeName: '周八', title: 'M-服务器部署', date: '2026-07-01', startHour: 10, duration: 2, priority: 'high', project: 'payment', confirmed: true, overdue: false, progress: 90, note: '月计划关联任务', isPrivate: false },
  { id: 60, memberId: 6, employeeName: '周八', title: '每日站会', date: '2026-07-01', startHour: 10, duration: 0.5, priority: 'low', project: '', confirmed: true, overdue: false, progress: 100, note: '', isPrivate: false },
  { id: 61, memberId: 6, employeeName: '周八', title: '监控告警排查', date: '2026-07-01', startHour: 14, duration: 2, priority: 'high', project: '', confirmed: true, overdue: false, progress: 100, note: '', isPrivate: false },
  { id: 62, memberId: 6, employeeName: '周八', title: 'M-安全漏洞修复', date: '2026-07-02', startHour: 9, duration: 6, priority: 'high', project: '', confirmed: true, overdue: true, progress: 30, note: '计划完成时间：昨天 18:00 | 当前状态：未提交', isPrivate: false },
  { id: 63, memberId: 6, employeeName: '周八', title: '线上故障排查', date: '2026-07-02', startHour: 16, duration: 1, priority: 'high', project: '', confirmed: false, overdue: false, progress: 0, note: '突发任务', isPrivate: false },
  { id: 64, memberId: 6, employeeName: '周八', title: 'M-服务器部署', date: '2026-07-03', startHour: 9, duration: 5, priority: 'high', project: 'order', confirmed: true, overdue: false, progress: 60, note: '月计划关联任务', isPrivate: false },
  { id: 65, memberId: 6, employeeName: '周八', title: '备份验证', date: '2026-07-03', startHour: 15, duration: 1.5, priority: 'medium', project: '', confirmed: true, overdue: false, progress: 100, note: '', isPrivate: false },
  { id: 66, memberId: 6, employeeName: '周八', title: 'M-性能优化', date: '2026-07-04', startHour: 9, duration: 6, priority: 'high', project: '', confirmed: true, overdue: false, progress: 40, note: '月计划关联任务', isPrivate: false },
  { id: 67, memberId: 6, employeeName: '周八', title: '运维周报', date: '2026-07-04', startHour: 16, duration: 1, priority: 'low', project: '', confirmed: true, overdue: false, progress: 100, note: '', isPrivate: false },
  { id: 68, memberId: 6, employeeName: '周八', title: '值班', date: '2026-07-06', startHour: 9, duration: 4, priority: 'medium', project: '', confirmed: true, overdue: false, progress: 100, note: '周末值班', isPrivate: false },
  { id: 69, memberId: 6, employeeName: '周八', title: '值班', date: '2026-07-07', startHour: 9, duration: 4, priority: 'medium', project: '', confirmed: true, overdue: false, progress: 100, note: '周末值班', isPrivate: false }
]

export const scheduledTasks = [
  { id: 1, title: '用户列表页面开发', date: '2026-07-02', startHour: 9, duration: 4, targetId: 1, locked: true, note: '' },
  { id: 2, title: '性能测试', date: '2026-07-02', startHour: 14, duration: 2, targetId: 2, locked: false, note: '' },
  { id: 3, title: '用户详情页面开发', date: '2026-07-03', startHour: 9, duration: 4, targetId: 1, locked: true, note: '' },
  { id: 4, title: '接口联调', date: '2026-07-03', startHour: 14, duration: 3, targetId: 1, locked: false, note: '' },
  { id: 5, title: '撰写周报', date: '2026-07-04', startHour: 17, duration: 0.5, targetId: null, locked: false, note: '' },
  { id: 6, title: '代码review', date: '2026-07-05', startHour: 10, duration: 1, targetId: 3, locked: false, note: '' }
]

export const teamStats = {
  overallCompletionRate: 78.5,
  avgQualityScore: 4.1,
  changeRate: 12,
  delayRate: 8,
  memberStats: [
    { name: '张三', completionRate: 81.7, qualityScore: 4.2, changeCount: 1, delayCount: 0 },
    { name: '李四', completionRate: 80, qualityScore: 4.0, changeCount: 2, delayCount: 1 },
    { name: '王五', completionRate: 0, qualityScore: null, changeCount: 0, delayCount: 0 },
    { name: '赵六', completionRate: 75, qualityScore: 3.8, changeCount: 1, delayCount: 2 }
  ],
  weeklyData: [65, 70, 72, 75, 78, 80, 78.5]
}