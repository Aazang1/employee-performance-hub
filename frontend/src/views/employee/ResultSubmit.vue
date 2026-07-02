<template>
  <div class="result-submit">
    <div class="page-header">
      <h2>成果提交</h2>
      <el-button type="primary" @click="showSubmitModal = true">提交成果</el-button>
    </div>
    
    <el-card class="plans-card">
      <template #header>
        <span>月计划基准版本</span>
      </template>
      
      <div class="plan-targets">
        <div v-for="target in monthlyTargets" :key="target.id" class="target-card">
          <div class="target-header">
            <span class="target-title">{{ target.title }}</span>
            <el-tag :type="getPriorityTagType(target.priority)">
              {{ getPriorityText(target.priority) }}
            </el-tag>
          </div>
          <div class="target-progress">
            <el-progress :percentage="target.progress" :color="getProgressColor(target.progress)" />
            <span>当前进度 {{ target.progress }}%</span>
          </div>
          <div class="target-results">
            <div v-if="getResultsByTarget(target.id).length > 0">
              <div v-for="result in getResultsByTarget(target.id)" :key="result.id" class="result-item">
                <div class="result-header">
                  <span>{{ result.submitDate }}</span>
                  <el-tag :type="getStatusTagType(result.status)">
                    {{ getStatusText(result.status) }}
                  </el-tag>
                </div>
                <p>{{ result.description }}</p>
                <div class="result-meta">
                  <span>完成比例：{{ result.completionRate }}%</span>
                  <span v-if="result.qualityScore">质量评分：{{ result.qualityScore }}分</span>
                </div>
                <div v-if="result.reviewComment" class="review-comment">
                  <span>领导评语：{{ result.reviewComment }}</span>
                </div>
              </div>
            </div>
            <div v-else class="no-result">
              <span>暂无提交记录</span>
              <el-button type="text" @click="submitForTarget(target)">提交成果</el-button>
            </div>
          </div>
        </div>
      </div>
    </el-card>
    
    <el-dialog v-model="showSubmitModal" title="提交成果" width="700px">
      <el-form ref="resultFormRef" :model="resultForm" label-width="100px">
        <el-form-item label="关联目标" prop="targetId">
          <el-select v-model="resultForm.targetId" placeholder="选择目标">
            <el-option v-for="target in monthlyTargets" :key="target.id" :label="target.title" :value="target.id" />
          </el-select>
        </el-form-item>
        
        <el-form-item label="完成比例" prop="completionRate">
          <div class="completion-rate-input">
            <el-slider v-model="resultForm.completionRate" :min="0" :max="100" :step="5" />
            <span class="rate-value">{{ resultForm.completionRate }}%</span>
          </div>
        </el-form-item>
        
        <el-form-item label="完成情况说明" prop="description">
          <el-textarea v-model="resultForm.description" :rows="4" placeholder="请详细描述完成情况" />
        </el-form-item>
        
        <el-form-item label="延期说明" v-if="resultForm.isDelayed">
          <el-textarea v-model="resultForm.delayReason" :rows="2" placeholder="请说明延期原因" />
        </el-form-item>
        
        <el-form-item label="附件">
          <div class="upload-area">
            <el-upload
              action="#"
              :auto-upload="false"
              :on-change="handleFileChange"
              :file-list="fileList"
              accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
            >
              <el-button type="text">
                <el-icon><component :is="icons.Upload" /></el-icon>
                上传附件
              </el-button>
            </el-upload>
          </div>
        </el-form-item>
        
        <el-form-item>
          <el-checkbox v-model="resultForm.isDelayed">是否延期</el-checkbox>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="cancelSubmit">取消</el-button>
        <el-button type="primary" @click="submitResult">提交</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Upload } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import { monthlyPlans, results } from '../../data/mockData'

const icons = { Upload }

const showSubmitModal = ref(false)
const fileList = ref([])

const resultForm = ref({
  targetId: null,
  completionRate: 0,
  description: '',
  isDelayed: false,
  delayReason: ''
})

const monthlyTargets = computed(() => {
  const plan = monthlyPlans.find(p => p.userId === 1)
  return plan ? plan.targets : []
})

const getResultsByTarget = (targetId) => {
  return results.filter(r => r.userId === 1 && r.targetId === targetId)
}

const submitForTarget = (target) => {
  resultForm.value.targetId = target.id
  showSubmitModal.value = true
}

const handleFileChange = () => {}

const cancelSubmit = () => {
  showSubmitModal.value = false
  resultForm.value = {
    targetId: null,
    completionRate: 0,
    description: '',
    isDelayed: false,
    delayReason: ''
  }
  fileList.value = []
}

const submitResult = () => {
  if (!resultForm.value.targetId) {
    ElMessage.warning('请选择关联目标')
    return
  }
  if (!resultForm.value.description.trim()) {
    ElMessage.warning('请填写完成情况说明')
    return
  }
  showSubmitModal.value = false
  ElMessage.success('成果已提交，等待领导验收')
  resultForm.value = {
    targetId: null,
    completionRate: 0,
    description: '',
    isDelayed: false,
    delayReason: ''
  }
  fileList.value = []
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

const getStatusTagType = (status) => {
  const map = { pending: 'warning', approved: 'success', rejected: 'danger' }
  return map[status] || 'info'
}

const getStatusText = (status) => {
  const map = { pending: '待验收', approved: '已通过', rejected: '未通过' }
  return map[status] || status
}
</script>

<style scoped>
.result-submit {
  max-width: 1000px;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.plan-targets {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.target-card {
  padding: 20px;
  background: #fafafa;
  border-radius: 8px;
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
  margin-bottom: 16px;
}

.target-progress span {
  font-size: 14px;
  color: #666;
}

.result-item {
  padding: 16px;
  background: white;
  border-radius: 6px;
  margin-bottom: 12px;
}

.result-item:last-child {
  margin-bottom: 0;
}

.result-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.result-header span:first-child {
  font-size: 13px;
  color: #999;
}

.result-item p {
  margin: 8px 0;
  color: #666;
}

.result-meta {
  display: flex;
  gap: 16px;
  font-size: 13px;
  color: #999;
}

.review-comment {
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid #f0f0f0;
  font-size: 13px;
  color: #6366f1;
}

.no-result {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  background: white;
  border-radius: 6px;
  color: #999;
}

.completion-rate-input {
  display: flex;
  align-items: center;
  gap: 16px;
}

.rate-value {
  font-weight: bold;
  color: #6366f1;
  min-width: 50px;
}

.upload-area {
  margin-top: 8px;
}
</style>