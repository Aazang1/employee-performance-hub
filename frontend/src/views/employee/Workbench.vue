<template>
  <div class="workbench">
    <h2>个人工作台</h2>
    
    <div class="stats-grid">
      <el-card class="stat-card">
        <div class="stat-icon blue">
          <el-icon><TrendCharts /></el-icon>
        </div>
        <div class="stat-content">
          <div class="stat-value">{{ stats.monthlyCompletionRate }}%</div>
          <div class="stat-label">月计划完成率</div>
        </div>
      </el-card>
      
      <el-card class="stat-card">
        <div class="stat-icon green">
          <el-icon><CircleCheck /></el-icon>
        </div>
        <div class="stat-content">
          <div class="stat-value">{{ stats.dailyCompletionRate }}%</div>
          <div class="stat-label">今日完成率</div>
        </div>
      </el-card>
      
      <el-card class="stat-card">
        <div class="stat-icon purple">
          <el-icon><Star /></el-icon>
        </div>
        <div class="stat-content">
          <div class="stat-value">{{ stats.qualityScore }}</div>
          <div class="stat-label">平均质量评分</div>
        </div>
      </el-card>
      
      <el-card class="stat-card">
        <div class="stat-icon orange">
          <el-icon><Refresh /></el-icon>
        </div>
        <div class="stat-content">
          <div class="stat-value">{{ stats.changeCount }}</div>
          <div class="stat-label">计划变更次数</div>
        </div>
      </el-card>
      
      <el-card class="stat-card">
        <div class="stat-icon red">
          <el-icon><Warning /></el-icon>
        </div>
        <div class="stat-content">
          <div class="stat-value">{{ stats.delayCount }}</div>
          <div class="stat-label">延期次数</div>
        </div>
      </el-card>
    </div>
    
    <div class="charts-section">
      <el-card>
        <template #header>
          <span>近期完成率趋势</span>
        </template>
        <div class="chart-container">
          <Line :data="trendChartData" :options="chartOptions" />
        </div>
      </el-card>
    </div>
    
    <div class="bottom-section">
      <el-card class="section-card">
        <template #header>
          <span>今日待办</span>
          <el-button type="text" @click="$router.push('/daily-plan')">查看全部</el-button>
        </template>
        <div class="todo-list">
          <div v-for="task in todayTasks" :key="task.id" class="todo-item">
            <el-checkbox :checked="task.status === 'completed'" />
            <span :class="{ completed: task.status === 'completed' }">{{ task.title }}</span>
            <el-tag :type="getPriorityTagType(task.priority)">{{ getPriorityText(task.priority) }}</el-tag>
          </div>
        </div>
      </el-card>
      
      <el-card class="section-card">
        <template #header>
          <span>月计划进度</span>
          <el-button type="text" @click="$router.push('/monthly-plan')">查看详情</el-button>
        </template>
        <div class="progress-list">
          <div v-for="target in monthlyTargets" :key="target.id" class="progress-item">
            <div class="progress-header">
              <span>{{ target.title }}</span>
              <span class="progress-value">{{ target.progress }}%</span>
            </div>
            <el-progress :percentage="target.progress" :color="getProgressColor(target.progress)" />
          </div>
        </div>
      </el-card>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Line } from 'vue-chartjs'
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler } from 'chart.js'
import { TrendCharts, CircleCheck, Star, Refresh, Warning } from '@element-plus/icons-vue'
import { employeeStats, monthlyPlans, dailyPlans } from '../../data/mockData'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler)

const stats = ref(employeeStats)

const todayTasks = computed(() => {
  const today = dailyPlans.find(p => p.date === '2026-07-03')
  return today ? today.tasks : []
})

const monthlyTargets = computed(() => {
  const plan = monthlyPlans.find(p => p.userId === 1)
  return plan ? plan.targets : []
})

const trendChartData = computed(() => ({
  labels: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
  datasets: [{
    label: '完成率',
    data: stats.value.trendData,
    borderColor: '#6366f1',
    backgroundColor: 'rgba(99, 102, 241, 0.1)',
    fill: true,
    tension: 0.4
  }]
}))

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false }
  },
  scales: {
    y: { beginAtZero: true, max: 100 }
  }
}

const getPriorityTagType = (priority) => {
  const map = { high: 'danger', medium: 'warning', low: 'success' }
  return map[priority] || 'info'
}

const getPriorityText = (priority) => {
  const map = { high: '高', medium: '中', low: '低' }
  return map[priority] || priority
}

const getProgressColor = (progress) => {
  if (progress >= 80) return '#67c23a'
  if (progress >= 50) return '#e6a23c'
  return '#f56c6c'
}
</script>

<style scoped>
.workbench {
  max-width: 1400px;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-bottom: 20px;
}

.stat-card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px;
}

.stat-icon {
  width: 50px;
  height: 50px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  color: white;
}

.stat-icon.blue { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); }
.stat-icon.green { background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%); }
.stat-icon.purple { background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%); color: #8b5cf6; }
.stat-icon.orange { background: linear-gradient(135deg, #fa709a 0%, #fee140 100%); color: #ea580c; }
.stat-icon.red { background: linear-gradient(135deg, #ff6e7f 0%, #bfe9ff 100%); color: #dc2626; }

.stat-value {
  font-size: 28px;
  font-weight: bold;
  color: #333;
}

.stat-label {
  font-size: 14px;
  color: #999;
}

.charts-section {
  margin-bottom: 20px;
}

.chart-container {
  height: 250px;
}

.bottom-section {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.section-card {
  height: 100%;
}

.todo-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid #f0f0f0;
}

.todo-item:last-child {
  border-bottom: none;
}

.todo-item .completed {
  text-decoration: line-through;
  color: #999;
}

.progress-item {
  margin-bottom: 16px;
}

.progress-item:last-child {
  margin-bottom: 0;
}

.progress-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
}

.progress-value {
  font-weight: bold;
  color: #6366f1;
}
</style>