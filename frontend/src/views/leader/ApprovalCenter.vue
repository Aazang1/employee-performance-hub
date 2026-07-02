<template>
  <div class="approval-center">
    <div class="page-header">
      <h2>审批中心</h2>
      <div class="filter-tabs">
        <el-tabs v-model="activeTab">
          <el-tab-pane label="全部" name="all" />
          <el-tab-pane label="月计划审批" name="monthly_plan" />
          <el-tab-pane label="变更申请" name="change_request" />
        </el-tabs>
      </div>
    </div>
    
    <el-card>
      <template #header>
        <span>待审批列表</span>
        <span class="count-badge">{{ pendingCount }} 项待处理</span>
      </template>
      
      <div v-if="filteredApprovals.length === 0" class="empty-state">
        <el-icon size="48" color="#ccc"><CircleCheck /></el-icon>
        <p>暂无待审批事项</p>
      </div>
      
      <div v-else class="approval-list">
        <div v-for="item in filteredApprovals" :key="item.id" class="approval-item">
          <div class="approval-header">
            <el-tag :type="getTypeTagType(item.type)">
              {{ getTypeText(item.type) }}
            </el-tag>
            <span class="approval-title">{{ item.title }}</span>
            <span class="approval-time">{{ item.applyDate }}</span>
          </div>
          
          <div class="approval-content">
            <div class="info-row">
              <span class="label">申请人：</span>
              <span>{{ item.applicant }}</span>
            </div>
            
            <div v-if="item.type === 'monthly_plan'" class="plan-details">
              <h4>计划目标</h4>
              <div v-for="target in item.details.targets" :key="target.title" class="target-row">
                <span>{{ target.title }}</span>
                <el-tag size="small" :type="getPriorityTagType(target.priority)">
                  {{ getPriorityText(target.priority) }}
                </el-tag>
              </div>
              <div class="cycle-info">周期：{{ item.details.cycle }}</div>
            </div>
            
            <div v-else class="change-details">
              <h4>变更信息</h4>
              <div class="info-row">
                <span class="label">计划名称：</span>
                <span>{{ item.details.planName }}</span>
              </div>
              <div class="info-row">
                <span class="label">版本：</span>
                <span>{{ item.details.version }}</span>
              </div>
              <div class="info-row">
                <span class="label">变更原因：</span>
                <span>{{ item.details.changeReason }}</span>
              </div>
              <div class="changed-fields">
                <span class="label">变更内容：</span>
                <el-tag v-for="(field, index) in item.details.changedFields" :key="index" size="small">
                  {{ field }}
                </el-tag>
              </div>
            </div>
          </div>
          
          <div class="approval-actions">
            <el-button type="success" @click="approve(item)">通过</el-button>
            <el-button type="danger" @click="reject(item)">驳回</el-button>
          </div>
        </div>
      </div>
    </el-card>
    
    <el-dialog v-model="showRejectModal" title="驳回理由" width="400px">
      <el-form ref="rejectFormRef" :model="rejectForm" label-width="80px">
        <el-form-item label="驳回理由" prop="reason">
          <el-textarea v-model="rejectForm.reason" :rows="4" placeholder="请说明驳回理由" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="cancelReject">取消</el-button>
        <el-button type="danger" @click="confirmReject">确认驳回</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { CircleCheck } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import { pendingApprovals } from '../../data/mockData'

const activeTab = ref('all')
const showRejectModal = ref(false)
const rejectForm = ref({ reason: '' })
const currentRejectItem = ref(null)

const filteredApprovals = computed(() => {
  if (activeTab.value === 'all') return pendingApprovals
  return pendingApprovals.filter(item => item.type === activeTab.value)
})

const pendingCount = computed(() => filteredApprovals.value.length)

const approve = (item) => {
  ElMessage.success('审批已通过')
}

const reject = (item) => {
  currentRejectItem.value = item
  showRejectModal.value = true
}

const cancelReject = () => {
  showRejectModal.value = false
  rejectForm.value = { reason: '' }
  currentRejectItem.value = null
}

const confirmReject = () => {
  if (!rejectForm.value.reason.trim()) {
    ElMessage.warning('请填写驳回理由')
    return
  }
  showRejectModal.value = false
  ElMessage.success('已驳回')
  rejectForm.value = { reason: '' }
  currentRejectItem.value = null
}

const getTypeTagType = (type) => {
  const map = { monthly_plan: 'primary', change_request: 'warning' }
  return map[type] || 'info'
}

const getTypeText = (type) => {
  const map = { monthly_plan: '月计划审批', change_request: '变更申请' }
  return map[type] || type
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
.approval-center {
  max-width: 1000px;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.count-badge {
  background: #f56c6c;
  color: white;
  padding: 4px 12px;
  border-radius: 10px;
  font-size: 12px;
}

.empty-state {
  text-align: center;
  padding: 40px;
}

.empty-state p {
  margin: 16px 0;
  color: #999;
}

.approval-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.approval-item {
  padding: 20px;
  background: #fafafa;
  border-radius: 8px;
}

.approval-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.approval-title {
  font-weight: bold;
  flex: 1;
}

.approval-time {
  font-size: 13px;
  color: #999;
}

.approval-content {
  margin-bottom: 16px;
}

.info-row {
  margin-bottom: 8px;
  font-size: 14px;
}

.info-row .label {
  color: #999;
}

.plan-details, .change-details {
  margin-top: 12px;
  padding: 12px;
  background: white;
  border-radius: 6px;
}

.plan-details h4, .change-details h4 {
  margin-bottom: 12px;
  font-size: 14px;
}

.target-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.target-row:last-child {
  margin-bottom: 0;
}

.cycle-info {
  margin-top: 8px;
  font-size: 13px;
  color: #999;
}

.changed-fields {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 8px;
}

.approval-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}
</style>