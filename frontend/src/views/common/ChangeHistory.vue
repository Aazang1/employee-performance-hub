<template>
  <div class="change-history">
    <div class="page-header">
      <h2>计划变更记录</h2>
    </div>
    
    <el-card>
      <el-table :data="changeList" style="width: 100%">
        <el-table-column prop="planName" label="计划名称" />
        <el-table-column prop="version" label="版本" />
        <el-table-column prop="changeDate" label="变更日期" />
        <el-table-column prop="changeReason" label="变更原因" />
        <el-table-column prop="changedFields" label="变更内容">
          <template #default="scope">
            <el-tag v-for="(field, index) in scope.row.changedFields" :key="index" size="small">
              {{ field }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="approver" label="审批人" />
        <el-table-column prop="status" label="状态">
          <template #default="scope">
            <el-tag :type="getStatusTagType(scope.row.status)">
              {{ getStatusText(scope.row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="approveComment" label="审批意见" />
        <el-table-column label="操作">
          <template #default="scope">
            <el-button type="text" @click="showDetail(scope.row)">查看详情</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
    
    <el-dialog v-model="showDetailModal" title="变更详情" width="600px">
      <div v-if="selectedChange" class="detail-content">
        <div class="detail-item">
          <span class="label">计划名称：</span>
          <span>{{ selectedChange.planName }}</span>
        </div>
        <div class="detail-item">
          <span class="label">版本：</span>
          <span>{{ selectedChange.version }}</span>
        </div>
        <div class="detail-item">
          <span class="label">变更日期：</span>
          <span>{{ selectedChange.changeDate }}</span>
        </div>
        <div class="detail-item">
          <span class="label">变更原因：</span>
          <span>{{ selectedChange.changeReason }}</span>
        </div>
        <div class="detail-item">
          <span class="label">变更内容：</span>
          <div>
            <el-tag v-for="(field, index) in selectedChange.changedFields" :key="index" size="small">
              {{ field }}
            </el-tag>
          </div>
        </div>
        <div class="detail-item">
          <span class="label">审批人：</span>
          <span>{{ selectedChange.approver || '待审批' }}</span>
        </div>
        <div class="detail-item">
          <span class="label">审批意见：</span>
          <span>{{ selectedChange.approveComment || '-' }}</span>
        </div>
      </div>
      <template #footer>
        <el-button @click="showDetailModal = false">关闭</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { changeHistory } from '../../data/mockData'

const changeList = ref(changeHistory)
const showDetailModal = ref(false)
const selectedChange = ref(null)

const showDetail = (change) => {
  selectedChange.value = change
  showDetailModal.value = true
}

const getStatusTagType = (status) => {
  const map = { pending: 'warning', approved: 'success', rejected: 'danger' }
  return map[status] || 'info'
}

const getStatusText = (status) => {
  const map = { pending: '待审批', approved: '已通过', rejected: '未通过' }
  return map[status] || status
}
</script>

<style scoped>
.change-history {
  max-width: 1200px;
}

.page-header {
  margin-bottom: 20px;
}

.detail-content {
  padding: 16px 0;
}

.detail-item {
  margin-bottom: 16px;
  font-size: 14px;
}

.detail-item .label {
  display: inline-block;
  width: 100px;
  color: #999;
}
</style>