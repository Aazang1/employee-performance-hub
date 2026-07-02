<template>
  <div class="team-dashboard">
    <div class="page-header">
      <h2>团队数据看板</h2>
      <div class="date-range">
        <el-date-picker
          v-model="dateRange"
          type="daterange"
          range-separator="至"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
        />
      </div>
    </div>
    
    <div class="stats-grid">
      <el-card class="stat-card">
        <div class="stat-icon blue">
          <el-icon><TrendCharts /></el-icon>
        </div>
        <div class="stat-info">
          <div class="stat-value">{{ teamStats.overallCompletionRate }}%</div>
          <div class="stat-label">团队完成率</div>
          <div class="stat-trend up">↑ 5%</div>
        </div>
      </el-card>
      
      <el-card class="stat-card">
        <div class="stat-icon green">
          <el-icon><Star /></el-icon>
        </div>
        <div class="stat-info">
          <div class="stat-value">{{ teamStats.avgQualityScore }}</div>
          <div class="stat-label">平均质量评分</div>
          <div class="stat-trend up">↑ 0.2</div>
        </div>
      </el-card>
      
      <el-card class="stat-card">
        <div class="stat-icon orange">
          <el-icon><Refresh /></el-icon>
        </div>
        <div class="stat-info">
          <div class="stat-value">{{ teamStats.changeRate }}%</div>
          <div class="stat-label">计划变更率</div>
          <div class="stat-trend down">↓ 3%</div>
        </div>
      </el-card>
      
      <el-card class="stat-card">
        <div class="stat-icon red">
          <el-icon><Warning /></el-icon>
        </div>
        <div class="stat-info">
          <div class="stat-value">{{ teamStats.delayRate }}%</div>
          <div class="stat-label">延期率</div>
          <div class="stat-trend up">↑ 1%</div>
        </div>
      </el-card>
    </div>
    
    <div class="charts-row">
      <el-card class="chart-card">
        <template #header>
          <span>团队完成率趋势</span>
        </template>
        <div class="chart-container">
          <Line :data="completionChartData" :options="chartOptions" />
        </div>
      </el-card>
      
      <el-card class="chart-card">
        <template #header>
          <span>成员完成率对比</span>
        </template>
        <div class="chart-container">
          <Bar :data="memberChartData" :options="barChartOptions" />
        </div>
      </el-card>
    </div>
    
    <div class="bottom-row">
      <el-card class="table-card">
        <template #header>
          <span>成员绩效排行（非公开）</span>
          <el-tag type="info" size="small">仅管理者可见</el-tag>
        </template>
        
        <el-table :data="rankedMembers" style="width: 100%">
          <el-table-column label="排名">
            <template #default="scope">
              <el-tag v-if="scope.$index === 0" type="warning">1</el-tag>
              <el-tag v-else-if="scope.$index === 1" type="info">2</el-tag>
              <el-tag v-else-if="scope.$index === 2" type="success">3</el-tag>
              <span v-else>{{ scope.$index + 1 }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="name" label="姓名" />
          <el-table-column prop="completionRate" label="完成率">
            <template #default="scope">
              <el-progress :percentage="scope.row.completionRate" :color="getProgressColor(scope.row.completionRate)" :show-text="false" style="width: 80px;" />
              <span>{{ scope.row.completionRate }}%</span>
            </template>
          </el-table-column>
          <el-table-column prop="qualityScore" label="质量评分">
            <template #default="scope">
              <el-rate :model-value="scope.row.qualityScore" :max="5" disabled />
            </template>
          </el-table-column>
          <el-table-column prop="changeCount" label="变更次数" />
          <el-table-column prop="delayCount" label="延期次数" />
        </el-table>
      </el-card>
      
      <el-card class="export-card">
        <template #header>
          <span>数据导出</span>
        </template>
        
        <div class="export-options">
          <div class="export-item">
            <span>个人计划报表</span>
            <el-button type="primary" @click="exportReport('personal')">导出 Excel</el-button>
          </div>
          <div class="export-item">
            <span>团队统计报表</span>
            <el-button type="primary" @click="exportReport('team')">导出 Excel</el-button>
          </div>
          <div class="export-item">
            <span>验收记录</span>
            <el-button type="primary" @click="exportReport('records')">导出 PDF</el-button>
          </div>
        </div>
        
        <div class="tips">
          <el-icon><InfoFilled /></el-icon>
          <span>导出的数据可用于绩效考核参考，但不直接决定绩效结果</span>
        </div>
      </el-card>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Line, Bar } from 'vue-chartjs'
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, Filler } from 'chart.js'
import { TrendCharts, Star, Refresh, Warning, InfoFilled } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import { teamStats } from '../../data/mockData'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, Filler)

const dateRange = ref(['2026-07-01', '2026-07-31'])

const rankedMembers = computed(() => {
  return [...teamStats.memberStats].sort((a, b) => {
    const scoreA = a.completionRate * 0.6 + (a.qualityScore || 0) * 10
    const scoreB = b.completionRate * 0.6 + (b.qualityScore || 0) * 10
    return scoreB - scoreA
  })
})

const completionChartData = computed(() => ({
  labels: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
  datasets: [{
    label: '完成率',
    data: teamStats.weeklyData,
    borderColor: '#6366f1',
    backgroundColor: 'rgba(99, 102, 241, 0.1)',
    fill: true,
    tension: 0.4
  }]
}))

const memberChartData = computed(() => ({
  labels: teamStats.memberStats.map(m => m.name),
  datasets: [{
    label: '完成率',
    data: teamStats.memberStats.map(m => m.completionRate),
    backgroundColor: ['#6366f1', '#8b5cf6', '#a78bfa', '#c4b5fd']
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

const barChartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false }
  },
  scales: {
    y: { beginAtZero: true, max: 100 }
  }
}

const exportReport = (type) => {
  ElMessage.success('报表正在生成，请稍候')
}

const getProgressColor = (progress) => {
  if (progress >= 80) return '#67c23a'
  if (progress >= 50) return '#e6a23c'
  return '#f56c6c'
}
</script>

<style scoped>
.team-dashboard {
  max-width: 1400px;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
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

.stat-trend {
  font-size: 12px;
  margin-top: 4px;
}

.stat-trend.up { color: #67c23a; }
.stat-trend.down { color: #f56c6c; }

.charts-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-bottom: 20px;
}

.chart-card {
  height: 300px;
}

.chart-container {
  height: 220px;
}

.bottom-row {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 20px;
}

.table-card {
  max-height: 400px;
}

.export-card {
  display: flex;
  flex-direction: column;
}

.export-options {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.export-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px;
  background: #fafafa;
  border-radius: 6px;
}

.tips {
  margin-top: auto;
  padding-top: 16px;
  border-top: 1px solid #f0f0f0;
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 12px;
  color: #999;
}
</style>