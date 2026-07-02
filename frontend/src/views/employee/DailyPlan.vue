<template>
  <div class="daily-plan">
    <div class="page-header">
      <h2>日计划</h2>
      <div class="header-actions">
        <el-date-picker
          v-model="selectedDate"
          type="date"
          placeholder="选择日期"
          @change="loadDailyPlan"
        />
        <el-button type="primary" @click="showAddModal = true">添加任务</el-button>
        <el-button type="success" @click="showScheduleBoard = true">排程计划</el-button>
      </div>
    </div>
    
    <el-card class="calendar-card">
      <div class="calendar-nav">
        <el-button @click="prevDay"><</el-button>
        <span>{{ formatDate(selectedDate) }}</span>
        <el-button @click="nextDay">></el-button>
        <el-button @click="today">今天</el-button>
      </div>
    </el-card>
    
    <el-card class="tasks-card">
      <template #header>
        <span>任务列表</span>
        <span class="stats-text">
          已完成 {{ dailyPlan.completedCount }} / {{ dailyPlan.totalCount }}
        </span>
      </template>
      
      <div v-if="dailyPlan.tasks.length === 0" class="empty-state">
        <el-icon size="48" color="#ccc"><component :is="icons.List" /></el-icon>
        <p>暂无任务，点击上方按钮添加</p>
      </div>
      
      <div v-else class="tasks-list">
        <div v-for="task in dailyPlan.tasks" :key="task.id" class="task-item">
          <div class="task-checkbox">
            <el-checkbox 
              :checked="task.status === 'completed'" 
              @change="toggleTask(task)"
            />
          </div>
          <div class="task-content">
            <span :class="{ completed: task.status === 'completed' }">{{ task.title }}</span>
            <div class="task-meta">
              <span class="meta-item">
                <el-icon size="12"><component :is="icons.Clock" /></el-icon>
                预计 {{ task.estimatedHours }}h
                <span v-if="task.actualHours > 0">/ 实际 {{ task.actualHours }}h</span>
              </span>
              <el-tag :type="getPriorityTagType(task.priority)" size="small">
                {{ getPriorityText(task.priority) }}
              </el-tag>
            </div>
          </div>
          <div class="task-actions">
            <el-button type="text" @click="editTask(task)">编辑</el-button>
            <el-button type="text" @click="deleteTask(task)">删除</el-button>
          </div>
        </div>
      </div>
    </el-card>
    
    <el-card class="stats-card">
      <template #header>
        <span>本周统计</span>
      </template>
      <div class="week-stats">
        <div v-for="(day, index) in weekDays" :key="index" class="day-stat">
          <div class="day-name">{{ getDayName(index) }}</div>
          <div class="day-progress">
            <div class="progress-bar">
              <div class="progress-fill" :style="{ width: day.completionRate + '%' }" />
            </div>
            <span>{{ day.completionRate }}%</span>
          </div>
        </div>
      </div>
    </el-card>
    
    <el-dialog v-model="showAddModal" :title="editingTask ? '编辑任务' : '添加任务'" width="500px">
      <el-form ref="taskFormRef" :model="taskForm" label-width="100px">
        <el-form-item label="任务标题" prop="title">
          <el-input v-model="taskForm.title" placeholder="输入任务标题" />
        </el-form-item>
        
        <el-form-item label="关联目标">
          <el-select v-model="taskForm.targetId" placeholder="选择关联的月计划目标">
            <el-option v-for="target in monthlyTargets" :key="target.id" :label="target.title" :value="target.id" />
          </el-select>
        </el-form-item>
        
        <el-form-item label="预计耗时（小时）" prop="hours">
          <el-input-number v-model="taskForm.hours" :min="0.5" :max="24" :step="0.5" />
        </el-form-item>
        
        <el-form-item label="优先级">
          <el-select v-model="taskForm.priority">
            <el-option label="高" value="high" />
            <el-option label="中" value="medium" />
            <el-option label="低" value="low" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="cancelAdd">取消</el-button>
        <el-button type="primary" @click="saveTask">保存</el-button>
      </template>
    </el-dialog>
    
    <ScheduleBoard 
      :visible="showScheduleBoard" 
      @close="showScheduleBoard = false" 
    />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { List, Clock } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import { dailyPlans, monthlyPlans } from '../../data/mockData'
import ScheduleBoard from '../../components/ScheduleBoard.vue'

const icons = { List, Clock }

const selectedDate = ref('2026-07-03')
const showAddModal = ref(false)
const editingTask = ref(null)
const showScheduleBoard = ref(false)

const taskForm = ref({
  title: '',
  targetId: null,
  hours: 1,
  priority: 'medium'
})

const dailyPlan = computed(() => {
  return dailyPlans.find(p => p.date === selectedDate.value) || {
    tasks: [],
    completedCount: 0,
    totalCount: 0
  }
})

const monthlyTargets = computed(() => {
  const plan = monthlyPlans.find(p => p.userId === 1)
  return plan ? plan.targets : []
})

const weekDays = ref([
  { completionRate: 80 },
  { completionRate: 90 },
  { completionRate: 75 },
  { completionRate: 100 },
  { completionRate: 85 },
  { completionRate: 60 },
  { completionRate: 0 }
])

const loadDailyPlan = () => {}

const prevDay = () => {
  const date = new Date(selectedDate.value)
  date.setDate(date.getDate() - 1)
  selectedDate.value = date.toISOString().split('T')[0]
}

const nextDay = () => {
  const date = new Date(selectedDate.value)
  date.setDate(date.getDate() + 1)
  selectedDate.value = date.toISOString().split('T')[0]
}

const today = () => {
  selectedDate.value = new Date().toISOString().split('T')[0]
}

const formatDate = (date) => {
  const d = new Date(date)
  const weekDays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
  return `${d.getMonth() + 1}月${d.getDate()}日 ${weekDays[d.getDay()]}`
}

const getDayName = (index) => {
  const names = ['一', '二', '三', '四', '五', '六', '日']
  return names[index]
}

const toggleTask = (task) => {
  task.status = task.status === 'completed' ? 'pending' : 'completed'
  if (task.status === 'completed' && task.actualHours === 0) {
    task.actualHours = task.estimatedHours
  }
}

const editTask = (task) => {
  editingTask.value = task
  taskForm.value = {
    title: task.title,
    targetId: task.targetId,
    hours: task.estimatedHours,
    priority: task.priority
  }
  showAddModal.value = true
}

const deleteTask = (task) => {
  const index = dailyPlan.value.tasks.indexOf(task)
  if (index > -1) {
    dailyPlan.value.tasks.splice(index, 1)
    ElMessage.success('任务已删除')
  }
}

const cancelAdd = () => {
  showAddModal.value = false
  editingTask.value = null
  taskForm.value = { title: '', targetId: null, hours: 1, priority: 'medium' }
}

const saveTask = () => {
  if (!taskForm.value.title.trim()) {
    ElMessage.warning('请输入任务标题')
    return
  }
  showAddModal.value = false
  ElMessage.success(editingTask.value ? '任务已更新' : '任务已添加')
  editingTask.value = null
  taskForm.value = { title: '', targetId: null, hours: 1, priority: 'medium' }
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
.daily-plan {
  max-width: 900px;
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

.calendar-card {
  margin-bottom: 20px;
}

.calendar-nav {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
}

.calendar-nav span {
  font-size: 16px;
  font-weight: bold;
}

.stats-text {
  color: #6366f1;
  font-weight: bold;
}

.empty-state {
  text-align: center;
  padding: 40px;
}

.empty-state p {
  margin: 16px 0;
  color: #999;
}

.task-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 16px;
  border-bottom: 1px solid #f0f0f0;
}

.task-item:last-child {
  border-bottom: none;
}

.task-content {
  flex: 1;
}

.task-content .completed {
  text-decoration: line-through;
  color: #999;
}

.task-meta {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 8px;
  font-size: 13px;
  color: #999;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 4px;
}

.task-actions {
  display: flex;
  gap: 8px;
}

.stats-card {
  margin-top: 20px;
}

.week-stats {
  display: flex;
  justify-content: space-between;
}

.day-stat {
  flex: 1;
  text-align: center;
}

.day-name {
  font-size: 12px;
  color: #999;
  margin-bottom: 8px;
}

.day-progress {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.progress-bar {
  width: 40px;
  height: 8px;
  background: #f0f0f0;
  border-radius: 4px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: #6366f1;
  border-radius: 4px;
}

.day-progress span {
  font-size: 12px;
  color: #666;
}
</style>