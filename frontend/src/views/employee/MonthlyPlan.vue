<template>
  <div class="monthly-plan">
    <div class="page-header">
      <h2>月计划制定</h2>
      <div class="header-actions">
        <el-date-picker
          v-model="selectedMonth"
          type="month"
          format="YYYY年MM月"
          placeholder="选择月份"
          @change="loadPlan"
        />
        <el-button v-if="plan.status !== 'approved'" type="primary" @click="showEditModal = true">
          编辑计划
        </el-button>
        <el-button v-if="plan.status === 'approved'" type="warning" @click="showChangeModal = true">
          变更申请
        </el-button>
      </div>
    </div>
    
    <el-card v-if="plan.status === 'approved'" class="plan-card">
      <template #header>
        <span>{{ selectedMonth }} 月计划（已审批通过）</span>
        <el-tag type="success">基准版本</el-tag>
      </template>
      
      <div class="plan-info">
        <div class="info-item">
          <span class="label">审批人：</span>
          <span>{{ plan.approver }}</span>
        </div>
        <div class="info-item">
          <span class="label">审批时间：</span>
          <span>{{ plan.approvedAt }}</span>
        </div>
      </div>
      
      <div class="targets-section">
        <h3>关键成果（KRS）</h3>
        <div class="targets-list">
          <div v-for="target in plan.targets" :key="target.id" class="target-item">
            <div class="target-header">
              <span class="target-title">{{ target.title }}</span>
              <el-tag :type="getPriorityTagType(target.priority)">
                {{ getPriorityText(target.priority) }}
              </el-tag>
            </div>
            <div class="target-progress">
              <el-progress :percentage="target.progress" :color="getProgressColor(target.progress)" />
              <span class="progress-text">完成 {{ target.progress }}%</span>
            </div>
          </div>
        </div>
      </div>
      
      <div class="total-progress">
        <span>整体完成率：</span>
        <span class="total-value">{{ plan.totalProgress }}%</span>
        <el-progress :percentage="plan.totalProgress" :color="getProgressColor(plan.totalProgress)" style="width: 300px;" />
      </div>
    </el-card>
    
    <el-card v-else-if="plan.status === 'pending'" class="plan-card">
      <template #header>
        <span>{{ selectedMonth }} 月计划</span>
        <el-tag type="warning">审批中</el-tag>
      </template>
      
      <div class="targets-section">
        <h3>关键成果（KRS）</h3>
        <div class="targets-list">
          <div v-for="target in plan.targets" :key="target.id" class="target-item">
            <div class="target-header">
              <span class="target-title">{{ target.title }}</span>
              <el-tag :type="getPriorityTagType(target.priority)">
                {{ getPriorityText(target.priority) }}
              </el-tag>
            </div>
          </div>
        </div>
      </div>
      
      <div class="pending-actions">
        <el-button type="primary" @click="showEditModal = true">修改并重新提交</el-button>
      </div>
    </el-card>
    
    <el-card v-else class="plan-card">
      <template #header>
        <span>{{ selectedMonth }} 月计划</span>
        <el-tag type="info">未制定</el-tag>
      </template>
      <div class="empty-state">
        <el-icon size="48" color="#ccc"><Files /></el-icon>
        <p>本月计划尚未制定</p>
        <el-button type="primary" @click="showEditModal = true">立即制定</el-button>
      </div>
    </el-card>
    
    <el-dialog v-model="showEditModal" title="制定月计划" width="600px">
      <el-form ref="planFormRef" :model="planForm" label-width="100px">
        <el-form-item label="计划周期" prop="cycle">
          <el-date-picker v-model="planForm.cycle" type="month" format="YYYY-MM" />
        </el-form-item>
        
        <el-form-item label="关键成果">
          <div class="targets-form">
            <div v-for="(target, index) in planForm.targets" :key="index" class="target-form-item">
              <el-input
                v-model="target.title"
                placeholder="输入目标描述"
                class="target-input"
              />
              <el-select v-model="target.type" class="target-select">
                <el-option label="关键目标" value="key" />
                <el-option label="常规任务" value="regular" />
              </el-select>
              <el-select v-model="target.priority" class="target-select">
                <el-option label="高" value="high" />
                <el-option label="中" value="medium" />
                <el-option label="低" value="low" />
              </el-select>
              <el-button v-if="planForm.targets.length > 1" type="danger" @click="removeTarget(index)">删除</el-button>
            </div>
          </div>
          <el-button type="text" @click="addTarget" :disabled="planForm.targets.length >= 5">
            + 添加目标（最多5个）
          </el-button>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showEditModal = false">取消</el-button>
        <el-button type="primary" @click="submitPlan">提交审批</el-button>
      </template>
    </el-dialog>
    
    <el-dialog v-model="showChangeModal" title="变更申请" width="600px">
      <el-form ref="changeFormRef" :model="changeForm" label-width="100px">
        <el-form-item label="变更原因" prop="reason">
          <el-textarea v-model="changeForm.reason" placeholder="请说明变更原因" />
        </el-form-item>
        
        <el-form-item label="变更内容" prop="content">
          <el-textarea v-model="changeForm.content" placeholder="请详细描述变更内容" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showChangeModal = false">取消</el-button>
        <el-button type="warning" @click="submitChange">提交变更申请</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Files } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import { monthlyPlans } from '../../data/mockData'

const selectedMonth = ref('2026-07')
const showEditModal = ref(false)
const showChangeModal = ref(false)

const plan = computed(() => {
  return monthlyPlans.find(p => p.userId === 1 && p.cycle === selectedMonth.value) || {
    id: null,
    status: 'empty',
    targets: []
  }
})

const planForm = ref({
  cycle: selectedMonth.value,
  targets: [
    { title: '', type: 'key', priority: 'high' },
    { title: '', type: 'key', priority: 'medium' },
    { title: '', type: 'regular', priority: 'low' }
  ]
})

const changeForm = ref({
  reason: '',
  content: ''
})

const loadPlan = () => {
  planForm.value.cycle = selectedMonth.value
}

const addTarget = () => {
  planForm.value.targets.push({ title: '', type: 'regular', priority: 'medium' })
}

const removeTarget = (index) => {
  planForm.value.targets.splice(index, 1)
}

const submitPlan = () => {
  const validTargets = planForm.value.targets.filter(t => t.title.trim())
  if (validTargets.length === 0) {
    ElMessage.warning('请至少添加一个目标')
    return
  }
  showEditModal.value = false
  ElMessage.success('计划已提交审批')
}

const submitChange = () => {
  if (!changeForm.value.reason.trim()) {
    ElMessage.warning('请填写变更原因')
    return
  }
  showChangeModal.value = false
  ElMessage.success('变更申请已提交')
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
.monthly-plan {
  max-width: 1000px;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.header-actions {
  display: flex;
  gap: 12px;
}

.plan-card {
  margin-bottom: 20px;
}

.plan-info {
  display: flex;
  gap: 24px;
  margin-bottom: 20px;
  padding-bottom: 16px;
  border-bottom: 1px solid #f0f0f0;
}

.info-item {
  font-size: 14px;
}

.info-item .label {
  color: #999;
}

.targets-section {
  margin-bottom: 20px;
}

.targets-section h3 {
  margin-bottom: 16px;
  font-size: 16px;
}

.target-item {
  padding: 16px;
  background: #fafafa;
  border-radius: 8px;
  margin-bottom: 12px;
}

.target-item:last-child {
  margin-bottom: 0;
}

.target-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.target-title {
  font-weight: bold;
}

.target-progress {
  display: flex;
  align-items: center;
  gap: 12px;
}

.progress-text {
  font-size: 14px;
  color: #666;
}

.total-progress {
  display: flex;
  align-items: center;
  gap: 12px;
  padding-top: 16px;
  border-top: 1px solid #f0f0f0;
}

.total-value {
  font-size: 20px;
  font-weight: bold;
  color: #6366f1;
}

.empty-state {
  text-align: center;
  padding: 40px;
}

.empty-state p {
  margin: 16px 0;
  color: #999;
}

.target-form-item {
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
}

.target-input {
  flex: 1;
}

.target-select {
  width: 120px;
}
</style>