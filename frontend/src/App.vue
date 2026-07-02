<template>
  <div class="app-container">
    <el-container>
      <el-aside width="200px" class="sidebar">
        <div class="logo">工作计划管理</div>
        <el-menu :default-active="activeMenu" class="menu" @select="handleMenuSelect">
          <template v-if="userRole === 'employee'">
            <el-menu-item index="/workbench">
              <el-icon><HomeFilled /></el-icon>
              <span>个人工作台</span>
            </el-menu-item>
            <el-menu-item index="/monthly-plan">
              <el-icon><Calendar /></el-icon>
              <span>月计划制定</span>
            </el-menu-item>
            <el-menu-item index="/daily-plan">
              <el-icon><Files /></el-icon>
              <span>日计划</span>
            </el-menu-item>
            <el-menu-item index="/result-submit">
              <el-icon><Upload /></el-icon>
              <span>成果提交</span>
            </el-menu-item>
            <el-menu-item index="/change-history">
              <el-icon><Clock /></el-icon>
              <span>变更记录</span>
            </el-menu-item>
          </template>
          <template v-else>
            <el-menu-item index="/leader/overview">
              <el-icon><Grid /></el-icon>
              <span>团队总览</span>
            </el-menu-item>
            <el-menu-item index="/leader/approval">
              <el-icon><Check /></el-icon>
              <span>审批中心</span>
            </el-menu-item>
            <el-menu-item index="/leader/review">
              <el-icon><Star /></el-icon>
              <span>成果验收</span>
            </el-menu-item>
            <el-menu-item index="/leader/schedule">
              <el-icon><Calendar /></el-icon>
              <span>团队日程总览</span>
            </el-menu-item>
            <el-menu-item index="/leader/dashboard">
              <el-icon><TrendCharts /></el-icon>
              <span>数据看板</span>
            </el-menu-item>
            <el-menu-item index="/change-history">
              <el-icon><Clock /></el-icon>
              <span>变更记录</span>
            </el-menu-item>
          </template>
        </el-menu>
      </el-aside>
      <el-container>
        <el-header class="header">
          <div class="header-right">
            <span>{{ userName }}</span>
            <el-button type="text" @click="handleLogout">退出登录</el-button>
          </div>
        </el-header>
        <el-container>
          <el-main class="main-content">
            <router-view :selected-date="selectedDate" @plan-update="handlePlanUpdate" />
          </el-main>
          <el-aside width="280px" class="right-sidebar">
            <CalendarPanel 
              :role="userRole"
              :selected-date="selectedDate"
              :daily-plans="dailyPlans"
              :results="results"
              @date-select="handleDateSelect"
              @plan-change="handlePlanChange"
            />
          </el-aside>
        </el-container>
      </el-container>
    </el-container>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { HomeFilled, Calendar, Files, Upload, Clock, Grid, Check, Star, TrendCharts } from '@element-plus/icons-vue'
import CalendarPanel from './components/CalendarPanel.vue'
import { dailyPlans as mockDailyPlans, results as mockResults } from './data/mockData'

const router = useRouter()
const route = useRoute()

const userRole = ref(localStorage.getItem('userRole') || 'employee')
const userName = ref(localStorage.getItem('userName') || '用户')
const selectedDate = ref('')
const dailyPlans = ref(mockDailyPlans)
const results = ref(mockResults)

const activeMenu = computed(() => route.path)

const handleMenuSelect = (index) => {
  router.push(index)
}

const handleLogout = () => {
  localStorage.removeItem('userRole')
  localStorage.removeItem('userName')
  router.push('/login')
}

const handleDateSelect = (date) => {
  selectedDate.value = date
}

const handlePlanUpdate = () => {
  selectedDate.value = ''
  setTimeout(() => {
    const today = new Date()
    selectedDate.value = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`
  }, 100)
}

const handlePlanChange = () => {
}
</script>

<style scoped>
.app-container {
  height: 100vh;
}

.sidebar {
  background: #ffffff;
  color: #333;
  border-right: 1px solid #e8e8e8;
}

.logo {
  padding: 20px;
  font-size: 18px;
  font-weight: bold;
  text-align: center;
  border-bottom: 1px solid #e8e8e8;
  color: #4a6cf7;
}

.menu {
  border-right: none;
}

.menu :deep(.el-menu-item) {
  color: #4a6cf7;
}

.menu :deep(.el-menu-item:hover) {
  background: rgba(74, 108, 247, 0.1);
}

.menu :deep(.el-menu-item.is-active) {
  background: rgba(74, 108, 247, 0.15);
  color: #4a6cf7;
}

.header {
  background: white;
  border-bottom: 1px solid #eee;
  display: flex;
  justify-content: flex-end;
  align-items: center;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 20px;
}

.main-content {
  background: #f5f7fa;
  padding: 20px;
}

.right-sidebar {
  background: #ffffff;
  border-left: 1px solid #e8e8e8;
  padding: 0;
}
</style>
