import { createRouter, createWebHistory } from 'vue-router'
import EmployeeWorkbench from '../views/employee/Workbench.vue'
import EmployeeMonthlyPlan from '../views/employee/MonthlyPlan.vue'
import EmployeeDailyPlan from '../views/employee/DailyPlan.vue'
import EmployeeResultSubmit from '../views/employee/ResultSubmit.vue'
import LeaderOverview from '../views/leader/TeamOverview.vue'
import LeaderApproval from '../views/leader/ApprovalCenter.vue'
import LeaderReview from '../views/leader/ResultReview.vue'
import LeaderDashboard from '../views/leader/TeamDashboard.vue'
import LeaderSchedule from '../views/leader/TeamScheduleDashboard.vue'
import ChangeHistory from '../views/common/ChangeHistory.vue'
import Login from '../views/Login.vue'

const routes = [
  { path: '/login', name: 'Login', component: Login },
  { path: '/', redirect: '/workbench' },
  { path: '/workbench', name: 'EmployeeWorkbench', component: EmployeeWorkbench },
  { path: '/monthly-plan', name: 'EmployeeMonthlyPlan', component: EmployeeMonthlyPlan },
  { path: '/daily-plan', name: 'EmployeeDailyPlan', component: EmployeeDailyPlan },
  { path: '/result-submit', name: 'EmployeeResultSubmit', component: EmployeeResultSubmit },
  { path: '/change-history', name: 'ChangeHistory', component: ChangeHistory },
  { path: '/leader/overview', name: 'LeaderOverview', component: LeaderOverview },
  { path: '/leader/approval', name: 'LeaderApproval', component: LeaderApproval },
  { path: '/leader/review', name: 'LeaderReview', component: LeaderReview },
  { path: '/leader/dashboard', name: 'LeaderDashboard', component: LeaderDashboard },
  { path: '/leader/schedule', name: 'LeaderSchedule', component: LeaderSchedule }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const isLoggedIn = localStorage.getItem('userRole')
  if (to.path !== '/login' && !isLoggedIn) {
    next('/login')
  } else {
    next()
  }
})

export default router