<template>
  <div class="result-review">
    <div class="page-header">
      <h2>成果验收</h2>
      <el-select v-model="filterUser" placeholder="选择员工">
        <el-option label="全部" value="" />
        <el-option label="张三" value="1" />
        <el-option label="李四" value="2" />
        <el-option label="王五" value="3" />
      </el-select>
    </div>
    
    <el-card>
      <template #header>
        <span>待验收成果</span>
        <span class="count-badge">{{ pendingResults.length }} 项待验收</span>
      </template>
      
      <div v-if="pendingResults.length === 0" class="empty-state">
        <el-icon size="48" color="#ccc"><component :is="icons.Star" /></el-icon>
        <p>暂无待验收成果</p>
      </div>
      
      <div v-else class="results-list">
        <div v-for="result in pendingResults" :key="result.id" class="result-item">
          <div class="result-header">
            <span class="employee-name">{{ result.userName }}</span>
            <span class="submit-date">{{ result.submitDate }}</span>
            <el-tag type="warning">待验收</el-tag>
          </div>
          
          <div class="compare-section">
            <div class="compare-column">
              <h4 class="column-title">原计划内容</h4>
              <div class="original-content">
                <p>{{ getTargetTitle(result.targetId) }}</p>
              </div>
            </div>
            
            <div class="compare-arrow">
              <el-icon><component :is="icons.ArrowRight" /></el-icon>
            </div>
            
            <div class="compare-column">
              <h4 class="column-title">实际成果</h4>
              <div class="actual-content">
                <div class="completion-rate">
                  <span>完成比例：</span>
                  <el-tag :type="getCompletionTagType(result.completionRate)">
                    {{ result.completionRate }}%
                  </el-tag>
                </div>
                <p>{{ result.description }}</p>
                <div v-if="result.attachments.length > 0" class="attachments">
                  <span class="label">附件：</span>
                  <el-tag v-for="file in result.attachments" :key="file" size="small">
                    {{ file }}
                  </el-tag>
                </div>
              </div>
            </div>
          </div>
          
          <div class="review-section">
            <div class="quality-score">
              <span class="label">质量评分：</span>
              <el-rate v-model="result.qualityScore" :max="5" allow-half />
              <span class="score-value">{{ result.qualityScore || '-' }}分</span>
            </div>
            <div class="review-comment">
              <span class="label">验收评语：</span>
              <el-input v-model="result.reviewComment" placeholder="请输入验收评语" />
            </div>
            <div class="review-actions">
              <el-button type="success" @click="approveResult(result)">通过</el-button>
              <el-button type="warning" @click="pendingResult(result)">待改进</el-button>
              <el-button type="danger" @click="rejectResult(result)">未通过</el-button>
            </div>
          </div>
        </div>
      </div>
    </el-card>
    
    <el-card class="history-card">
      <template #header>
        <span>已验收记录</span>
      </template>
      
      <el-table :data="approvedResults" style="width: 100%">
        <el-table-column prop="userName" label="员工" />
        <el-table-column prop="submitDate" label="提交日期" />
        <el-table-column label="目标">
          <template #default="scope">
            {{ getTargetTitle(scope.row.targetId) }}
          </template>
        </el-table-column>
        <el-table-column prop="completionRate" label="完成比例">
          <template #default="scope">
            <el-tag :type="getCompletionTagType(scope.row.completionRate)">
              {{ scope.row.completionRate }}%
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="qualityScore" label="质量评分">
          <template #default="scope">
            <el-rate :model-value="scope.row.qualityScore" :max="5" disabled />
          </template>
        </el-table-column>
        <el-table-column prop="reviewComment" label="评语" />
        <el-table-column prop="status" label="状态">
          <template #default="scope">
            <el-tag :type="getStatusTagType(scope.row.status)">
              {{ getStatusText(scope.row.status) }}
            </el-tag>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Star, ArrowRight } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import { results, monthlyPlans } from '../../data/mockData'

const icons = { Star, ArrowRight }

const filterUser = ref('')

const pendingResults = computed(() => {
  let filtered = results.filter(r => r.status === 'pending')
  if (filterUser.value) {
    filtered = filtered.filter(r => r.userId === parseInt(filterUser.value))
  }
  return filtered
})

const approvedResults = computed(() => {
  return results.filter(r => r.status === 'approved')
})

const getTargetTitle = (targetId) => {
  for (const plan of monthlyPlans) {
    const target = plan.targets.find(t => t.id === targetId)
    if (target) return target.title
  }
  return '未知目标'
}

const approveResult = (result) => {
  if (!result.qualityScore) {
    ElMessage.warning('请先给出质量评分')
    return
  }
  result.status = 'approved'
  ElMessage.success('验收已通过')
}

const pendingResult = (result) => {
  if (!result.qualityScore) {
    ElMessage.warning('请先给出质量评分')
    return
  }
  result.status = 'pending_improve'
  ElMessage.success('已标记为待改进')
}

const rejectResult = (result) => {
  if (!result.reviewComment) {
    ElMessage.warning('请填写驳回理由')
    return
  }
  result.status = 'rejected'
  ElMessage.success('已驳回')
}

const getCompletionTagType = (rate) => {
  if (rate >= 80) return 'success'
  if (rate >= 50) return 'warning'
  return 'danger'
}

const getStatusTagType = (status) => {
  const map = { approved: 'success', rejected: 'danger', pending_improve: 'warning' }
  return map[status] || 'info'
}

const getStatusText = (status) => {
  const map = { approved: '已通过', rejected: '未通过', pending_improve: '待改进' }
  return map[status] || status
}
</script>

<style scoped>
.result-review {
  max-width: 1200px;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.count-badge {
  background: #e6a23c;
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

.results-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.result-item {
  padding: 20px;
  background: #fafafa;
  border-radius: 8px;
}

.result-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.employee-name {
  font-weight: bold;
  font-size: 16px;
}

.submit-date {
  font-size: 13px;
  color: #999;
}

.compare-section {
  display: flex;
  gap: 16px;
  margin-bottom: 20px;
}

.compare-column {
  flex: 1;
  padding: 16px;
  background: white;
  border-radius: 6px;
}

.column-title {
  margin-bottom: 12px;
  font-size: 14px;
  color: #666;
  padding-bottom: 8px;
  border-bottom: 1px solid #f0f0f0;
}

.compare-arrow {
  display: flex;
  align-items: center;
  color: #ccc;
}

.completion-rate {
  margin-bottom: 12px;
}

.completion-rate .label {
  color: #999;
}

.attachments {
  margin-top: 12px;
}

.attachments .label {
  color: #999;
}

.review-section {
  padding-top: 16px;
  border-top: 1px solid #f0f0f0;
}

.quality-score {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.quality-score .label {
  color: #999;
}

.score-value {
  font-weight: bold;
  color: #6366f1;
}

.review-comment {
  display: flex;
  gap: 12px;
  margin-bottom: 16px;
}

.review-comment .label {
  color: #999;
  min-width: 80px;
}

.review-comment .el-input {
  flex: 1;
}

.review-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}

.history-card {
  margin-top: 20px;
}
</style>