<template>
  <div class="schedule-board" v-if="visible">
    <div class="board-overlay" @click="handleClose" />
    <div class="board-container">
      <div class="board-header">
        <h2>工作排程台</h2>
        <div class="header-tools">
          <el-button-group>
            <el-button :type="viewMode === 'week' ? 'primary' : ''" @click="viewMode = 'week'">周视图</el-button>
            <el-button :type="viewMode === 'month' ? 'primary' : ''" @click="viewMode = 'month'">月视图</el-button>
          </el-button-group>
          <el-button @click="handleClose">关闭</el-button>
        </div>
      </div>
      
      <div class="board-body">
        <div class="calendar-area">
          <div class="calendar-nav">
            <el-button @click="prevPeriod"><</el-button>
            <span>{{ periodTitle }}</span>
            <el-button @click="nextPeriod">></el-button>
            <el-button @click="goToday">今天</el-button>
          </div>
          
          <div class="calendar-grid">
            <div class="time-header">
              <div class="time-cell" />
              <div 
                v-for="day in visibleDays" 
                :key="day.dateStr" 
                class="day-header"
                :class="{ today: day.isToday, selected: day.dateStr === selectedDate }"
                @click="selectDate(day.dateStr)"
              >
                <span class="day-name">{{ day.weekDay }}</span>
                <span class="day-date">{{ day.day }}</span>
                <div class="day-status" :class="day.saturation" />
              </div>
            </div>
            
            <div class="calendar-body">
              <div v-for="hour in timeSlots" :key="hour" class="time-row">
                <div class="time-cell">{{ hour }}:00</div>
                <div 
                  v-for="day in visibleDays" 
                  :key="day.dateStr"
                  class="day-cell"
                  :class="[day.saturation, { conflict: hasConflict(day.dateStr, hour) }]"
                  @dragover.prevent="handleDragOver($event, day.dateStr, hour)"
                  @drop="handleDrop($event, day.dateStr, hour)"
                  @click="handleCellClick(day.dateStr, hour)"
                >
                  <div 
                    v-for="task in getTasksForSlot(day.dateStr, hour)" 
                    :key="task.id"
                    class="task-block"
                    :class="{ locked: task.locked }"
                    :style="{ height: task.duration * 60 + 'px' }"
                    draggable="true"
                    @dragstart="handleDragStart($event, task)"
                    @click.stop="selectTask(task)"
                  >
                    <span class="task-name">{{ task.title }}</span>
                    <span class="task-duration">{{ task.duration }}h</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div class="calendar-legend">
            <span>饱和度:</span>
            <span class="legend-item"><span class="dot green" />空闲(&lt;6h)</span>
            <span class="legend-item"><span class="dot yellow" />正常(6-8h)</span>
            <span class="legend-item"><span class="dot orange" />饱和(8-10h)</span>
            <span class="legend-item"><span class="dot red" />超负荷(&gt;10h)</span>
          </div>
        </div>
        
        <div class="sidebar-area">
          <div class="panel-section">
            <h3>计划词库</h3>
            <div class="plan-library">
              <div 
                v-for="plan in planLibrary" 
                :key="plan.id"
                class="plan-card"
                :class="{ selected: selectedPlans.includes(plan.id) }"
                draggable="true"
                @dragstart="handlePlanDragStart($event, plan)"
                @click="togglePlanSelect(plan.id)"
              >
                <div class="plan-title">{{ plan.title }}</div>
                <div class="plan-meta">
                  <span>{{ plan.duration }}h</span>
                  <span v-if="plan.targetId" class="target-tag">目标{{ plan.targetId }}</span>
                </div>
              </div>
            </div>
          </div>
          
          <div class="panel-section">
            <h3>预设时间块</h3>
            <div class="time-blocks">
              <div 
                v-for="block in timeBlocks" 
                :key="block.value"
                class="time-block"
                :class="{ selected: selectedTimeBlocks.includes(block.value) }"
                @click="toggleTimeBlock(block.value)"
              >
                <span>{{ block.label }}</span>
              </div>
            </div>
          </div>
          
          <div class="panel-section">
            <h3>快捷操作</h3>
            <div class="quick-actions">
              <el-button type="primary" block @click="batchSchedule" :disabled="selectedPlans.length === 0">
                批量排程 ({{ selectedPlans.length }})
              </el-button>
              <el-button block @click="copyTask" :disabled="!selectedTask">
                复制任务到多日期
              </el-button>
            </div>
          </div>
        </div>
      </div>
      
      <div class="board-footer" v-if="selectedTask">
        <div class="task-preview">
          <h4>{{ selectedTask.title }}</h4>
          <div class="preview-info">
            <span>日期: {{ selectedTask.date }}</span>
            <span>时间: {{ selectedTask.startHour }}:00 - {{ selectedTask.startHour + selectedTask.duration }}:00</span>
            <span>耗时: {{ selectedTask.duration }}h</span>
          </div>
          <div class="preview-actions">
            <el-input-number v-model="selectedTask.duration" :min="0.5" :max="12" :step="0.5" />
            <el-input v-model="selectedTask.note" placeholder="添加备注" style="width: 200px" />
            <el-button type="primary" @click="saveTask">保存</el-button>
            <el-button @click="deleteTask">删除</el-button>
          </div>
        </div>
      </div>
      
      <el-dialog v-model="showAdjustDialog" title="调整任务时间" width="400px">
        <el-form :model="adjustForm" label-width="100px">
          <el-form-item label="调整原因" required>
            <el-select v-model="adjustForm.reason" placeholder="选择原因">
              <el-option label="依赖延迟" value="dependency" />
              <el-option label="优先级变更" value="priority" />
              <el-option label="资源调整" value="resource" />
              <el-option label="其他" value="other" />
            </el-select>
          </el-form-item>
          <el-form-item label="详细说明">
            <el-input v-model="adjustForm.note" type="textarea" rows="3" />
          </el-form-item>
        </el-form>
        <template #footer>
          <el-button @click="showAdjustDialog = false">取消</el-button>
          <el-button type="primary" @click="confirmAdjust">确认调整</el-button>
        </template>
      </el-dialog>
    </div>
  </div>
</template>

<script setup>import { ref, computed } from 'vue';
import { ElMessage } from 'element-plus';
import { planLibrary, timeBlocks as presetTimeBlocks, scheduledTasks } from '../data/mockData';
const props = defineProps({
 visible: { type: Boolean, default: false }
});
const emit = defineEmits(['close']);
const viewMode = ref('week');
const currentStartDate = ref(new Date());
const selectedDate = ref('');
const selectedPlans = ref([]);
const selectedTimeBlocks = ref([]);
const selectedTask = ref(null);
const draggingTask = ref(null);
const draggingPlan = ref(null);
const showAdjustDialog = ref(false);
const adjustForm = ref({ reason: '', note: '' });
const timeSlots = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18];
const timeBlocks = ref(presetTimeBlocks);
const tasks = ref([...scheduledTasks]);
const visibleDays = computed(() => {
 const days = [];
 const start = new Date(currentStartDate.value);
 const weekDays = ['日', '一', '二', '三', '四', '五', '六'];
 const count = viewMode.value === 'week' ? 7 : 14;
 for (let i = 0; i < count; i++) {
 const date = new Date(start);
 date.setDate(date.getDate() + i);
 const dateStr = date.toISOString().split('T')[0];
 const today = new Date();
 const isToday = today.toISOString().split('T')[0] === dateStr;
 const dayTasks = tasks.value.filter(t => t.date === dateStr);
 const totalHours = dayTasks.reduce((sum, t) => sum + t.duration, 0);
 let saturation = 'green';
 if (totalHours >= 6 && totalHours < 8)
 saturation = 'yellow';
 else if (totalHours >= 8 && totalHours < 10)
 saturation = 'orange';
 else if (totalHours >= 10)
 saturation = 'red';
 days.push({
 dateStr,
 day: date.getDate(),
 weekDay: weekDays[date.getDay()],
 isToday,
 saturation,
 totalHours
 });
 }
 return days;
});
const periodTitle = computed(() => {
 const start = new Date(currentStartDate.value);
 const end = new Date(currentStartDate.value);
 end.setDate(end.getDate() + (viewMode.value === 'week' ? 6 : 13));
 return `${start.getFullYear()}年${start.getMonth() + 1}月${start.getDate()}日 - ${end.getMonth() + 1}月${end.getDate()}日`;
});
const prevPeriod = () => {
 const days = viewMode.value === 'week' ? 7 : 14;
 currentStartDate.value.setDate(currentStartDate.value.getDate() - days);
};
const nextPeriod = () => {
 const days = viewMode.value === 'week' ? 7 : 14;
 currentStartDate.value.setDate(currentStartDate.value.getDate() + days);
};
const goToday = () => {
 const today = new Date();
 currentStartDate.value = today;
};
const selectDate = (dateStr) => {
 selectedDate.value = dateStr;
};
const getTasksForSlot = (dateStr, hour) => {
 return tasks.value.filter(t => t.date === dateStr && t.startHour === hour);
};
const hasConflict = (dateStr, hour) => {
 const slotTasks = getTasksForSlot(dateStr, hour);
 return slotTasks.length > 1;
};
const selectTask = (task) => {
 selectedTask.value = task;
};
const handleCellClick = (dateStr, hour) => {
 if (selectedPlans.value.length > 0) {
 selectedPlans.value.forEach(planId => {
 const plan = planLibrary.find(p => p.id === planId);
 if (plan) {
 addTask(dateStr, hour, plan);
 }
 });
 selectedPlans.value = [];
 ElMessage.success(`已添加 ${selectedPlans.value.length} 个任务`);
 }
};
const addTask = (dateStr, hour, plan) => {
 const newTask = {
 id: Date.now(),
 title: plan.title,
 date: dateStr,
 startHour: hour,
 duration: plan.duration,
 targetId: plan.targetId,
 locked: !!plan.targetId,
 note: ''
 };
 tasks.value.push(newTask);
};
const handleDragOver = () => {
};
const handleDrop = (event, dateStr, hour) => {
 event.preventDefault();
 if (draggingPlan.value) {
 addTask(dateStr, hour, draggingPlan.value);
 draggingPlan.value = null;
 ElMessage.success('任务已添加到日历');
 }
 else if (draggingTask.value) {
 const task = draggingTask.value;
 if (task.locked) {
 showAdjustDialog.value = true;
 adjustForm.value = { reason: '', note: '' };
 }
 else {
 task.date = dateStr;
 task.startHour = hour;
 ElMessage.success('任务已调整');
 }
 draggingTask.value = null;
 }
};
const handleDragStart = (event, task) => {
 draggingTask.value = task;
 event.dataTransfer.effectAllowed = 'move';
};
const handlePlanDragStart = (event, plan) => {
 draggingPlan.value = plan;
 event.dataTransfer.effectAllowed = 'copy';
};
const togglePlanSelect = (planId) => {
 const index = selectedPlans.value.indexOf(planId);
 if (index > -1) {
 selectedPlans.value.splice(index, 1);
 }
 else {
 selectedPlans.value.push(planId);
 }
};
const toggleTimeBlock = (value) => {
 const index = selectedTimeBlocks.value.indexOf(value);
 if (index > -1) {
 selectedTimeBlocks.value.splice(index, 1);
 }
 else {
 selectedTimeBlocks.value.push(value);
 }
};
const batchSchedule = () => {
 if (!selectedDate.value) {
 ElMessage.warning('请先选择目标日期');
 return;
 }
 selectedPlans.value.forEach(planId => {
 const plan = planLibrary.find(p => p.id === planId);
 if (plan) {
 addTask(selectedDate.value, 9, plan);
 }
 });
 selectedPlans.value = [];
 ElMessage.success('批量排程完成');
};
const copyTask = () => {
 if (!selectedTask.value)
 return;
 ElMessage.info('请选择目标日期，任务将自动复制');
};
const saveTask = () => {
 if (selectedTask.value) {
 ElMessage.success('任务已保存');
 }
};
const deleteTask = () => {
 if (selectedTask.value) {
 const index = tasks.value.indexOf(selectedTask.value);
 if (index > -1) {
 tasks.value.splice(index, 1);
 }
 selectedTask.value = null;
 ElMessage.success('任务已删除');
 }
};
const confirmAdjust = () => {
 if (!adjustForm.value.reason) {
 ElMessage.warning('请选择调整原因');
 return;
 }
 if (draggingTask.value) {
 draggingTask.value.date = selectedDate.value || draggingTask.value.date;
 }
 showAdjustDialog.value = false;
 ElMessage.success('任务调整已记录');
};
const handleClose = () => {
 emit('close');
};
</script>

<style scoped>
.schedule-board {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 1000;
}

.board-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
}

.board-container {
  position: absolute;
  top: 20px;
  left: 20px;
  right: 20px;
  bottom: 20px;
  background: white;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
}

.board-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 24px;
  border-bottom: 1px solid #e8e8e8;
  background: #fafafa;
}

.board-header h2 {
  margin: 0;
  font-size: 18px;
}

.header-tools {
  display: flex;
  gap: 12px;
  align-items: center;
}

.board-body {
  flex: 1;
  display: flex;
  overflow: hidden;
}

.calendar-area {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-right: 1px solid #e8e8e8;
}

.calendar-nav {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 12px;
  border-bottom: 1px solid #e8e8e8;
}

.calendar-nav span {
  font-size: 14px;
  font-weight: 600;
}

.calendar-grid {
  flex: 1;
  overflow: auto;
}

.time-header {
  display: flex;
  position: sticky;
  top: 0;
  background: white;
  z-index: 10;
  border-bottom: 1px solid #e8e8e8;
}

.time-cell {
  width: 60px;
  min-width: 60px;
  padding: 8px;
  text-align: center;
  font-size: 12px;
  color: #999;
  border-right: 1px solid #e8e8e8;
}

.day-header {
  flex: 1;
  min-width: 120px;
  padding: 8px;
  text-align: center;
  border-right: 1px solid #e8e8e8;
  cursor: pointer;
  position: relative;
}

.day-header:hover {
  background: #f5f7fa;
}

.day-header.today {
  background: rgba(74, 108, 247, 0.1);
}

.day-header.selected {
  background: #4a6cf7;
  color: white;
}

.day-name {
  font-size: 12px;
  color: #999;
  display: block;
}

.day-header.selected .day-name {
  color: rgba(255, 255, 255, 0.8);
}

.day-date {
  font-size: 16px;
  font-weight: bold;
  display: block;
  margin: 4px 0;
}

.day-status {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  margin: 0 auto;
}

.day-status.green { background: #67c23a; }
.day-status.yellow { background: #e6a23c; }
.day-status.orange { background: #f97316; }
.day-status.red { background: #f56c6c; }

.calendar-body {
  display: flex;
  flex-direction: column;
}

.time-row {
  display: flex;
  border-bottom: 1px solid #f0f0f0;
}

.time-row .time-cell {
  border-right: 1px solid #f0f0f0;
  border-bottom: none;
  padding: 0;
  line-height: 60px;
}

.day-cell {
  flex: 1;
  min-width: 120px;
  height: 60px;
  border-right: 1px solid #f0f0f0;
  padding: 4px;
  position: relative;
  overflow: visible;
}

.day-cell.green { background: rgba(103, 194, 58, 0.05); }
.day-cell.yellow { background: rgba(230, 162, 60, 0.1); }
.day-cell.orange { background: rgba(249, 115, 22, 0.1); }
.day-cell.red { background: rgba(245, 108, 108, 0.15); }
.day-cell.conflict { background: rgba(245, 108, 108, 0.3) !important; }

.task-block {
  background: #4a6cf7;
  color: white;
  padding: 4px 6px;
  border-radius: 4px;
  font-size: 12px;
  cursor: move;
  margin-bottom: 2px;
  overflow: hidden;
}

.task-block.locked {
  background: #909399;
  cursor: not-allowed;
}

.task-name {
  display: block;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.task-duration {
  font-size: 10px;
  opacity: 0.8;
}

.calendar-legend {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 16px;
  border-top: 1px solid #e8e8e8;
  font-size: 12px;
  color: #666;
  background: #fafafa;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 4px;
}

.dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
}

.dot.green { background: #67c23a; }
.dot.yellow { background: #e6a23c; }
.dot.orange { background: #f97316; }
.dot.red { background: #f56c6c; }

.sidebar-area {
  width: 320px;
  display: flex;
  flex-direction: column;
  overflow: auto;
  padding: 16px;
  background: #fafafa;
}

.panel-section {
  margin-bottom: 20px;
}

.panel-section h3 {
  font-size: 14px;
  font-weight: 600;
  margin: 0 0 12px;
  padding-bottom: 8px;
  border-bottom: 1px solid #e8e8e8;
}

.plan-library {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.plan-card {
  background: white;
  padding: 12px;
  border-radius: 8px;
  border: 2px solid transparent;
  cursor: grab;
  transition: all 0.2s;
}

.plan-card:hover {
  border-color: #4a6cf7;
}

.plan-card.selected {
  border-color: #4a6cf7;
  background: rgba(74, 108, 247, 0.05);
}

.plan-title {
  font-size: 13px;
  font-weight: 500;
  margin-bottom: 4px;
}

.plan-meta {
  display: flex;
  gap: 8px;
  font-size: 12px;
  color: #999;
}

.target-tag {
  background: rgba(74, 108, 247, 0.1);
  color: #4a6cf7;
  padding: 2px 6px;
  border-radius: 4px;
}

.time-blocks {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.time-block {
  padding: 8px 16px;
  background: white;
  border-radius: 6px;
  font-size: 13px;
  cursor: pointer;
  border: 2px solid transparent;
  transition: all 0.2s;
}

.time-block:nth-child(1) { background: rgba(103, 194, 58, 0.1); color: #67c23a; }
.time-block:nth-child(2) { background: rgba(74, 108, 247, 0.1); color: #4a6cf7; }
.time-block:nth-child(3) { background: rgba(230, 162, 60, 0.1); color: #e6a23c; }
.time-block:nth-child(4) { background: rgba(249, 115, 22, 0.1); color: #f97316; }
.time-block:nth-child(5) { background: rgba(245, 108, 108, 0.1); color: #f56c6c; }
.time-block:nth-child(6) { background: rgba(144, 147, 153, 0.1); color: #909399; }

.time-block.selected {
  border-color: #4a6cf7;
  transform: scale(1.05);
}

.quick-actions {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.board-footer {
  padding: 12px 24px;
  border-top: 1px solid #e8e8e8;
  background: #fafafa;
}

.task-preview {
  display: flex;
  align-items: center;
  gap: 16px;
}

.task-preview h4 {
  margin: 0;
  font-size: 14px;
}

.preview-info {
  display: flex;
  gap: 16px;
  font-size: 12px;
  color: #666;
}

.preview-actions {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-left: auto;
}
</style>
