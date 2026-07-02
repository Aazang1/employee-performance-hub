<template>
  <div class="team-overview">
    <div class="page-header">
      <h2>团队计划总览</h2>
      <el-date-picker
        v-model="selectedMonth"
        type="month"
        format="YYYY年MM月"
        placeholder="选择月份"
      />
    </div>
    
    <div class="stats-row">
      <el-card class="stat-card">
        <div class="stat-header">
          <span>团队整体完成率</span>
          <el-tag type="success">{{ teamStats.overallCompletionRate }}%</el-tag>
        </div>
      </el-card>
      <el-card class="stat-card">
        <div class="stat-header">
          <span>平均质量评分</span>
          <el-tag type="primary">{{ teamStats.avgQualityScore }}分</el-tag>
        </div>
      </el-card>
      <el-card class="stat-card">
        <div class="stat-header">
          <span>计划变更率</span>
          <el-tag type="warning">{{ teamStats.changeRate }}%</el-tag>
        </div>
      </el-card>
      <el-card class="stat-card">
        <div class="stat-header">
          <span>延期率</span>
          <el-tag type="danger">{{ teamStats.delayRate }}%</el-tag>
        </div>
      </el-card>
    </div>
    
    <div class="section-row">
      <el-card class="members-card">
        <template #header>
          <span>成员进度</span>
        </template>
        
        <div class="members-list">
          <div v-for="member in teamStats.memberStats" :key="member.name" class="member-item">
            <div class="member-info">
              <span class="member-name">{{ member.name }}</span>
              <el-tag :type="getProgressTagType(member.completionRate)">
                {{ member.completionRate }}%
              </el-tag>
            </div>
            <el-progress :percentage="member.completionRate" :color="getProgressColor(member.completionRate)" />
            <div class="member-meta">
              <span>质量：{{ member.qualityScore || '-' }}</span>
              <span>变更：{{ member.changeCount }}次</span>
              <span>延期：{{ member.delayCount }}次</span>
            </div>
          </div>
        </div>
      </el-card>
      
      <el-card class="plans-card">
        <template #header>
          <span>待办事项</span>
        </template>
        
        <div class="todo-list">
          <div class="todo-item">
            <el-tag type="warning" size="small">待审批</el-tag>
            <span>王五的月计划</span>
            <el-button type="text" @click="$router.push('/leader/approval')">处理</el-button>
          </div>
          <div class="todo-item">
            <el-tag type="warning" size="small">待审批</el-tag>
            <span>王五的计划变更申请</span>
            <el-button type="text" @click="$router.push('/leader/approval')">处理</el-button>
          </div>
          <div class="todo-item">
            <el-tag type="info" size="small">待验收</el-tag>
            <span>张三的成果提交（2项）</span>
            <el-button type="text" @click="$router.push('/leader/review')">验收</el-button>
          </div>
        </div>
      </el-card>
    </div>
    
    <el-card class="plans-table-card">
      <template #header>
        <span>团队计划列表</span>
      </template>
      
      <el-table :data="monthlyPlans" style="width: 100%">
        <el-table-column prop="userName" label="员工" />
        <el-table-column prop="cycle" label="周期" />
        <el-table-column prop="status" label="状态">
          <template #default="scope">
            <el-tag :type="getStatusTagType(scope.row.status)">
              {{ getStatusText(scope.row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="totalProgress" label="完成率">
          <template #default="scope">
            <el-progress :percentage="scope.row.totalProgress" :color="getProgressColor(scope.row.totalProgress)" :show-text="false" style="width: 80px;" />
            <span>{{ scope.row.totalProgress }}%</span>
          </template>
        </el-table-column>
        <el-table-column prop="approver" label="审批人" />
        <el-table-column label="操作">
          <template #default="scope">
            <el-button type="text" @click="viewPlan(scope.row)">查看详情</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
    
    <el-dialog v-model="showPlanModal" title="计划详情" width="700px">
      <div v-if="selectedPlan" class="plan-detail">
        <div class="detail-header">
          <span>{{ selectedPlan.userName }} - {{ selectedPlan.cycle }}月计划</span>
          <el-tag :type="getStatusTagType(selectedPlan.status)">
            {{ getStatusText(selectedPlan.status) }}
          </el-tag>
        </div>
        <div class="detail-info">
          <span>审批人：{{ selectedPlan.approver || '-' }}</span>
          <span>审批时间：{{ selectedPlan.approvedAt || '-' }}</span>
          <span>整体完成率：{{ selectedPlan.totalProgress }}%</span>
        </div>
        <div class="targets-list">
          <h4>关键成果</h4>
          <div v-for="target in selectedPlan.targets" :key="target.id" class="target-item">
            <div class="target-header">
              <span>{{ target.title }}</span>
              <el-tag :type="getPriorityTagType(target.priority)">
                {{ getPriorityText(target.priority) }}
              </el-tag>
            </div>
            <el-progress :percentage="target.progress" :color="getProgressColor(target.progress)" />
          </div>
        </div>
      </div>
      <template #footer>
        <el-button @click="showPlanModal = false">关闭</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { teamStats, monthlyPlans } from '../../data/mockData'

const selectedMonth = ref('2026-07')
const showPlanModal = ref(false)
const selectedPlan = ref(null)

const viewPlan = (plan) => {
  selectedPlan.value = plan
  showPlanModal.value = true
}

const getProgressTagType = (progress) => {
  if (progress >= 80) return 'success'
  if (progress >= 50) return 'warning'
  return 'danger'
}

const getProgressColor = (progress) => {
  if (progress >= 80) return '#67c23a'
  if (progress >= 50) return '#e6a23c'
  return '#f56c6c'
}

const getStatusTagType = (status) => {
  const map = { pending: 'warning', approved: 'success', rejected: 'danger' }
  return map[status] || 'info'
}

const getStatusText = (status) => {
  const map = { pending: '审批中', approved: '已通过', rejected: '已驳回' }
  return map[status] || status
}

const getPriorityTagType = (priority) => {
  const map = { high: 'danger', medium: 'warning', low: 'success' }
  return map[priority] || 'info'
}

const getPriorityText = (priority) => {
  const map = { high: '高', medium: '中', low: '低' }
  return map[priority] || priority
}
</script>

<style scoped>
.team-overview {
  max-width: 1400px;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.stats-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 20px;
}

.stat-card {
  padding: 20px;
}

.stat-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.section-row {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 20px;
  margin-bottom: 20px;
}

.members-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.member-item {
  padding: 12px;
  background: #fafafa;
  border-radius: 6px;
}

.member-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.member-name {
  font-weight: bold;
}

.member-meta {
  display: flex;
  gap: 16px;
  margin-top: 8px;
  font-size: 12px;
  color: #999;
}

.todo-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  border-bottom: 1px solid #f0f0f0;
}

.todo-item:last-child {
  border-bottom: none;
}

.plan-detail {
  padding: 16px 0;
}

.detail-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  font-weight: bold;
}

.detail-info {
  display: flex;
  gap: 24px;
  margin-bottom: 16px;
  padding-bottom: 16px;
  border-bottom: 1px solid #f0f0f0;
  font-size: 14px;
  color: #666;
}

.targets-list h4 {
  margin-bottom: 12px;
}

.target-item {
  margin-bottom: 12px;
}

.target-item:last-child {
  margin-bottom: 0;
}

.target-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}
</style>