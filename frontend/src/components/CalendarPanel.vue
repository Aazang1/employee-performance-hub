<template>
  <div class="calendar-panel">
    <div class="panel-header">
      <div class="month-nav">
        <el-button icon="ArrowLeft" @click="prevMonth" size="small" />
        <span>{{ currentYear }}年{{ currentMonth + 1 }}月</span>
        <el-button icon="ArrowRight" @click="nextMonth" size="small" />
      </div>
      <div v-if="role === 'leader'" class="team-filter">
        <el-select v-model="selectedMember" size="small" placeholder="选择成员">
          <el-option label="全员" value="all" />
          <el-option v-for="member in teamMembers" :key="member.id" :label="member.name" :value="member.id" />
        </el-select>
      </div>
    </div>
    
    <div class="calendar-grid">
      <div class="weekdays">
        <div v-for="day in weekdays" :key="day" class="weekday">{{ day }}</div>
      </div>
      <div class="dates">
        <div 
          v-for="(cell, index) in calendarCells" 
          :key="index" 
          class="date-cell"
          :class="[
            cell.status,
            { today: cell.isToday, selected: cell.dateStr === selectedDate }
          ]"
          @click="handleDateClick(cell)"
          @dragover.prevent="handleDragOver"
          @drop="handleDrop(cell)"
        >
          <span class="date-num">{{ cell.day }}</span>
          <div v-if="cell.taskCount > 0" class="task-dots">
            <span 
              v-for="i in Math.min(cell.taskCount, 5)" 
              :key="i" 
              class="dot"
              :class="{ key: i <= cell.keyTaskCount }"
            />
          </div>
          <div v-if="cell.attention" class="attention-badge">!</div>
        </div>
      </div>
    </div>
    
    <div class="legend">
      <div class="legend-item">
        <span class="color-box gray" />
        <span>无计划</span>
      </div>
      <div class="legend-item">
        <span class="color-box blue" />
        <span>有计划未完成</span>
      </div>
      <div class="legend-item">
        <span class="color-box green" />
        <span>全部完成</span>
      </div>
      <div class="legend-item">
        <span class="color-box orange" />
        <span>部分完成</span>
      </div>
      <div class="legend-item">
        <span class="color-box red" />
        <span>逾期未完成</span>
      </div>
    </div>

    <el-dialog v-model="showDragDialog" title="调整任务日期" width="400px">
      <el-form :model="dragForm" label-width="80px">
        <el-form-item label="变更原因" required>
          <el-input v-model="dragForm.reason" type="textarea" rows="3" placeholder="请填写调整原因" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showDragDialog = false">取消</el-button>
        <el-button type="primary" @click="confirmDrag">确认调整</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="showDetailDialog" :title="`${selectedDate} 详情`" width="500px">
      <div v-if="selectedDateData">
        <div v-if="selectedDateData.tasks.length > 0">
          <h4>计划任务</h4>
          <el-timeline>
            <el-timeline-item 
              v-for="task in selectedDateData.tasks" 
              :key="task.id"
              :type="task.status === 'completed' ? 'success' : 'primary'"
            >
              <div class="task-item">
                <span class="task-title">{{ task.title }}</span>
                <span class="task-status" :class="task.status">{{ task.status === 'completed' ? '已完成' : '未完成' }}</span>
              </div>
              <div class="task-meta">
                <span>预估: {{ task.estimatedHours }}h</span>
                <span>实际: {{ task.actualHours }}h</span>
              </div>
            </el-timeline-item>
          </el-timeline>
        </div>
        <div v-else>
          <p class="empty-text">当日无计划任务</p>
        </div>
        <div v-if="selectedDateData.results.length > 0">
          <h4>成果记录</h4>
          <el-timeline>
            <el-timeline-item 
              v-for="result in selectedDateData.results" 
              :key="result.id"
              :type="result.status === 'approved' ? 'success' : result.status === 'rejected' ? 'danger' : 'warning'"
            >
              <div class="result-item">
                <span class="result-title">{{ result.description }}</span>
                <span class="result-rate">完成率: {{ result.completionRate }}%</span>
              </div>
              <div class="result-meta">
                <span>质量评分: {{ result.qualityScore || '-' }}</span>
                <span>状态: {{ getStatusText(result.status) }}</span>
              </div>
            </el-timeline-item>
          </el-timeline>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>import { ref, computed } from 'vue';
import { ElMessage } from 'element-plus';
const props = defineProps({
 role: { type: String, default: 'employee' },
 selectedDate: { type: String, default: '' },
 dailyPlans: { type: Array, default: () => [] },
 results: { type: Array, default: () => [] }
});
const emit = defineEmits(['date-select', 'plan-change']);
const weekdays = ['一', '二', '三', '四', '五', '六', '日'];
const now = new Date();
const currentYear = ref(now.getFullYear());
const currentMonth = ref(now.getMonth());
const selectedMember = ref('all');
const showDragDialog = ref(false);
const showDetailDialog = ref(false);
const dragForm = ref({ reason: '' });
const draggingTask = ref(null);
const teamMembers = [
 { id: 1, name: '张三' },
 { id: 2, name: '李四' },
 { id: 3, name: '王五' },
 { id: 4, name: '赵六' }
];
const calendarCells = computed(() => {
 const year = currentYear.value;
 const month = currentMonth.value;
 const firstDay = new Date(year, month, 1);
 const lastDay = new Date(year, month + 1, 0);
 const startPadding = firstDay.getDay() === 0 ? 6 : firstDay.getDay() - 1;
 const endPadding = 42 - (startPadding + lastDay.getDate());
 const cells = [];
 for (let i = 0; i < startPadding; i++) {
 cells.push({ day: '', dateStr: '', status: 'empty', taskCount: 0, keyTaskCount: 0, attention: false, isToday: false });
 }
 for (let day = 1; day <= lastDay.getDate(); day++) {
 const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
 const today = new Date();
 const isToday = today.getFullYear() === year &&
 today.getMonth() === month &&
 today.getDate() === day;
 const dayPlan = props.dailyPlans.find(p => p.date === dateStr);
 const dayResults = props.results.filter(r => r.submitDate === dateStr);
 let taskCount = 0;
 let keyTaskCount = 0;
 let completedCount = 0;
 let totalCount = 0;
 let attention = false;
 if (dayPlan) {
 taskCount = dayPlan.totalCount;
 keyTaskCount = dayPlan.tasks.filter(t => t.priority === 'high').length;
 completedCount = dayPlan.completedCount;
 totalCount = dayPlan.totalCount;
 }
 const status = getStatus(dateStr, completedCount, totalCount);
 if (status === 'overdue' || dayPlan?.tasks.some(t => t.status === 'pending' && new Date(dateStr) < today)) {
 attention = true;
 }
 cells.push({
 day,
 dateStr,
 status,
 taskCount,
 keyTaskCount,
 attention,
 isToday
 });
 }
 for (let i = 0; i < endPadding; i++) {
 cells.push({ day: '', dateStr: '', status: 'empty', taskCount: 0, keyTaskCount: 0, attention: false, isToday: false });
 }
 return cells;
});
const selectedDateData = computed(() => {
 if (!props.selectedDate)
 return null;
 const dayPlan = props.dailyPlans.find(p => p.date === props.selectedDate);
 const dayResults = props.results.filter(r => r.submitDate === props.selectedDate);
 return {
 tasks: dayPlan?.tasks || [],
 results: dayResults
 };
});
const getStatus = (dateStr, completedCount, totalCount) => {
 if (totalCount === 0)
 return 'gray';
 const today = new Date();
 const cellDate = new Date(dateStr);
 if (completedCount === totalCount)
 return 'green';
 if (completedCount > 0 && completedCount < totalCount)
 return 'orange';
 if (cellDate < today && completedCount < totalCount)
 return 'overdue';
 return 'blue';
};
const getStatusText = (status) => {
 const map = {
 pending: '待验收',
 approved: '已通过',
 rejected: '未通过',
 'in-progress': '进行中'
 };
 return map[status] || status;
};
const prevMonth = () => {
 if (currentMonth.value === 0) {
 currentMonth.value = 11;
 currentYear.value--;
 }
 else {
 currentMonth.value--;
 }
};
const nextMonth = () => {
 if (currentMonth.value === 11) {
 currentMonth.value = 0;
 currentYear.value++;
 }
 else {
 currentMonth.value++;
 }
};
const handleDateClick = (cell) => {
 if (!cell.dateStr)
 return;
 emit('date-select', cell.dateStr);
 showDetailDialog.value = true;
};
const handleDragOver = () => {
};
const handleDrop = (cell) => {
 if (!cell.dateStr || !draggingTask.value)
 return;
 showDragDialog.value = true;
};
const confirmDrag = () => {
 if (!dragForm.value.reason.trim()) {
 ElMessage.warning('请填写变更原因');
 return;
 }
 ElMessage.success('任务日期调整成功，已记录变更原因');
 showDragDialog.value = false;
 dragForm.value.reason = '';
 draggingTask.value = null;
};
</script>

<style scoped>
.calendar-panel {
  display: flex;
  flex-direction: column;
}

.panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  border-bottom: 1px solid #e8e8e8;
}

.month-nav {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 14px;
  font-weight: 600;
}

.team-filter {
  flex-shrink: 0;
}

.calendar-grid {
  padding: 12px 16px;
}

.weekdays {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  margin-bottom: 8px;
}

.weekday {
  text-align: center;
  font-size: 12px;
  color: #999;
  padding: 8px 0;
}

.dates {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 4px;
}

.date-cell {
  aspect-ratio: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  cursor: pointer;
  position: relative;
  transition: all 0.2s;
}

.date-cell:hover {
  transform: scale(1.05);
  z-index: 1;
}

.date-cell.selected {
  box-shadow: 0 0 0 2px #4a6cf7;
}

.date-cell.empty {
  pointer-events: none;
}

.date-cell.today {
  border: 2px solid #4a6cf7;
}

.date-num {
  font-size: 13px;
  font-weight: 500;
}

.date-cell.gray .date-num {
  color: #ccc;
}

.date-cell.blue .date-num {
  color: #4a6cf7;
}

.date-cell.green .date-num {
  color: #67c23a;
}

.date-cell.orange .date-num {
  color: #e6a23c;
}

.date-cell.overdue .date-num {
  color: #f56c6c;
}

.date-cell.gray {
  background: transparent;
}

.date-cell.blue {
  background: rgba(74, 108, 247, 0.1);
}

.date-cell.green {
  background: rgba(103, 194, 58, 0.1);
}

.date-cell.orange {
  background: rgba(230, 162, 60, 0.1);
}

.date-cell.overdue {
  background: rgba(245, 108, 108, 0.1);
}

.task-dots {
  display: flex;
  gap: 2px;
  margin-top: 2px;
}

.dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #4a6cf7;
}

.dot.key {
  background: #f56c6c;
}

.attention-badge {
  position: absolute;
  top: 2px;
  right: 2px;
  width: 14px;
  height: 14px;
  background: #f56c6c;
  color: white;
  font-size: 10px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.legend {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 8px 16px;
  border-top: 1px solid #e8e8e8;
  background: #fafafa;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  color: #666;
}

.color-box {
  width: 12px;
  height: 12px;
  border-radius: 4px;
}

.color-box.gray { background: transparent; border: 1px solid #ccc; }
.color-box.blue { background: rgba(74, 108, 247, 0.3); }
.color-box.green { background: rgba(103, 194, 58, 0.3); }
.color-box.orange { background: rgba(230, 162, 60, 0.3); }
.color-box.red { background: rgba(245, 108, 108, 0.3); }

.task-item, .result-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.task-title, .result-title {
  flex: 1;
  font-size: 14px;
}

.task-status {
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 4px;
}

.task-status.completed {
  background: rgba(103, 194, 58, 0.1);
  color: #67c23a;
}

.task-status.pending {
  background: rgba(74, 108, 247, 0.1);
  color: #4a6cf7;
}

.task-meta, .result-meta {
  display: flex;
  gap: 16px;
  font-size: 12px;
  color: #999;
  margin-top: 4px;
}

.result-rate {
  font-size: 12px;
  color: #e6a23c;
}

.empty-text {
  text-align: center;
  color: #999;
  padding: 20px;
}

h4 {
  margin: 16px 0 8px;
  font-size: 14px;
  font-weight: 600;
}
</style>
