<template>
  <div class="team-schedule">
    <div class="page-header">
      <h2>团队日程总览</h2>
      <div class="header-tools">
        <el-button-group>
          <el-button :type="viewMode === 'week' ? 'primary' : ''" @click="viewMode = 'week'">周视图</el-button>
          <el-button :type="viewMode === 'month' ? 'primary' : ''" @click="viewMode = 'month'">月视图</el-button>
        </el-button-group>
        <el-date-picker
          v-model="selectedDate"
          type="date"
          placeholder="选择日期"
          @change="loadData"
        />
        <el-select v-model="filterProject" placeholder="按项目筛选" clearable>
          <el-option label="全部项目" value="" />
          <el-option label="用户管理模块" value="user" />
          <el-option label="订单系统重构" value="order" />
          <el-option label="数据库优化" value="database" />
        </el-select>
        <el-select v-model="filterStatus" placeholder="按繁忙程度" clearable>
          <el-option label="全部" value="" />
          <el-option label="正常" value="green" />
          <el-option label="饱和" value="yellow" />
          <el-option label="超负荷" value="red" />
        </el-select>
      </div>
    </div>

    <div class="swimlane-wrapper">
      <div class="top-header">
        <div class="header-left">团队成员 / 时间</div>
        <div class="header-dates">
          <div 
            v-for="day in visibleDays" 
            :key="day.dateStr" 
            class="header-day"
            :class="{ today: day.isToday }"
          >
            <span class="day-name">{{ day.weekDay }}</span>
            <span class="day-date">{{ day.month }}/{{ day.day }}</span>
          </div>
        </div>
      </div>

      <div class="main-content">
        <div 
          v-for="member in filteredMembers" 
          :key="member.id" 
          class="member-block"
        >
          <div class="member-left">
            <div class="member-header" :class="{ warning: member.hasWarning }">
              <div class="avatar" :style="{ background: member.avatarColor }">{{ member.name[0] }}</div>
              <div class="member-detail">
                <span class="name">{{ member.name }}</span>
                <span class="position">{{ member.position }}</span>
              </div>
              <div class="load-status" :class="member.loadStatus">
                <span class="status-dot" />
              </div>
            </div>
            <div 
              v-for="hour in timeSlots" 
              :key="hour" 
              class="hour-time-cell"
            >{{ hour }}:00</div>
          </div>
          <div class="member-right">
            <div 
              v-for="day in visibleDays" 
              :key="day.dateStr" 
              class="day-column"
              :class="{ today: day.isToday }"
            >
              <div 
                v-for="hour in timeSlots" 
                :key="hour" 
                class="hour-cell"
              >
                <div 
                  v-for="task in getTasksForMemberAtHour(member.id, day.dateStr, hour)" 
                  :key="task.id"
                  class="task-block"
                  :class="[
                    task.priority,
                    { 
                      confirmed: task.confirmed,
                      draft: !task.confirmed,
                      overdue: task.overdue,
                      private: task.isPrivate
                    }
                  ]"
                  draggable="true"
                  @dragstart="handleDragStart($event, task, member)"
                  @click="showTaskDetail(task)"
                  @mouseenter="showTooltip($event, task)"
                  @mouseleave="hideTooltip"
                >
                  <span v-if="task.title.startsWith('M-')" class="m-tag">M</span>
                  <span class="task-title">{{ task.isPrivate ? '●●●' : task.title.replace('M-', '') }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div 
      v-if="tooltipVisible" 
      class="tooltip"
      :style="{ left: tooltipPosition.x + 'px', top: tooltipPosition.y + 'px' }"
    >
      {{ tooltipText }}
    </div>

    <el-drawer 
      v-model="showDetailDrawer" 
      title="任务详情" 
      direction="rtl"
      size="400px"
    >
      <div v-if="selectedTask" class="task-detail">
        <div class="detail-section">
          <h4>基本信息</h4>
          <div class="detail-row">
            <span class="label">任务名称</span>
            <span class="value">{{ selectedTask.title }}</span>
          </div>
          <div class="detail-row">
            <span class="label">所属员工</span>
            <span class="value">{{ selectedTask.employeeName }}</span>
          </div>
          <div class="detail-row">
            <span class="label">关联项目</span>
            <el-tag>{{ selectedTask.project || '无' }}</el-tag>
          </div>
          <div class="detail-row">
            <span class="label">排程时间</span>
            <span class="value">{{ selectedTask.date }} {{ selectedTask.startHour }}:00 - {{ selectedTask.startHour + selectedTask.duration }}:00</span>
          </div>
          <div class="detail-row">
            <span class="label">优先级</span>
            <el-tag :type="getPriorityTagType(selectedTask.priority)">
              {{ getPriorityText(selectedTask.priority) }}
            </el-tag>
          </div>
          <div class="detail-row">
            <span class="label">状态</span>
            <span class="value">
              <span :class="selectedTask.confirmed ? 'confirmed-text' : 'draft-text'">
                {{ selectedTask.confirmed ? '已确认' : '计划中' }}
              </span>
              <span v-if="selectedTask.overdue" class="overdue-text">（已逾期）</span>
            </span>
          </div>
        </div>
        
        <div class="detail-section">
          <h4>进度与备注</h4>
          <div class="detail-row">
            <span class="label">当前进度</span>
            <el-progress :percentage="selectedTask.progress" :show-text="false" />
            <span>{{ selectedTask.progress }}%</span>
          </div>
          <div class="detail-row">
            <span class="label">员工备注</span>
            <p class="note">{{ selectedTask.note || '暂无备注' }}</p>
          </div>
        </div>
        
        <div class="detail-section">
          <h4>领导操作</h4>
          <el-input v-model="leaderComment" type="textarea" placeholder="添加评论或指导意见" rows="3" />
          <div class="action-buttons">
            <el-button @click="markAttention">标记关注</el-button>
            <el-button type="warning" @click="rejectTask">打回修改</el-button>
            <el-button type="primary" @click="approveTask">确认通过</el-button>
          </div>
        </div>
      </div>
    </el-drawer>

    <el-dialog v-model="showDispatchDialog" title="调度任务" width="450px">
      <el-form :model="dispatchForm" label-width="100px">
        <el-form-item label="目标员工" required>
          <el-select v-model="dispatchForm.targetMember">
            <el-option v-for="m in teamMembers" :key="m.id" :label="m.name" :value="m.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="调度原因" required>
          <el-select v-model="dispatchForm.reason">
            <el-option label="资源平衡" value="balance" />
            <el-option label="能力匹配" value="skill" />
            <el-option label="优先级调整" value="priority" />
            <el-option label="其他" value="other" />
          </el-select>
        </el-form-item>
        <el-form-item label="详细说明">
          <el-input v-model="dispatchForm.note" type="textarea" rows="3" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showDispatchDialog = false">取消</el-button>
        <el-button type="primary" @click="confirmDispatch">确认调度</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>import { ref, computed } from 'vue';
import { Warning } from '@element-plus/icons-vue';
import { ElMessage } from 'element-plus';
import { teamMembers, teamScheduleTasks } from '../../data/mockData';
const viewMode = ref('week');
const selectedDate = ref(new Date());
const filterProject = ref('');
const filterStatus = ref('');

const initDate = () => {
  const today = new Date();
  const dayOfWeek = today.getDay();
  const monday = new Date(today);
  monday.setDate(today.getDate() - (dayOfWeek === 0 ? 6 : dayOfWeek - 1));
  selectedDate.value = monday;
};

initDate();
const showDetailDrawer = ref(false);
const showDispatchDialog = ref(false);
const selectedTask = ref(null);
const leaderComment = ref('');
const draggingTask = ref(null);
const sourceMember = ref(null);
const dispatchForm = ref({ targetMember: '', reason: '', note: '' });
const tooltipVisible = ref(false);
const tooltipText = ref('');
const tooltipPosition = ref({ x: 0, y: 0 });
const timeSlots = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18];
const formatDateStr = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const visibleDays = computed(() => {
 const days = [];
 const start = new Date(selectedDate.value);
 const weekDays = ['日', '一', '二', '三', '四', '五', '六'];
 const count = viewMode.value === 'week' ? 7 : 14;
 const todayStr = formatDateStr(new Date());
 for (let i = 0; i < count; i++) {
 const date = new Date(start);
 date.setDate(date.getDate() + i);
 const dateStr = formatDateStr(date);
 days.push({
 dateStr,
 day: date.getDate(),
 month: date.getMonth() + 1,
 weekDay: weekDays[date.getDay()],
 isToday: todayStr === dateStr,
 holiday: date.getDate() === 1 && date.getMonth() === 0
 });
 }
 return days;
});
const filteredMembers = computed(() => {
 return teamMembers.map(member => {
 const loadStatus = calculateLoadStatus(member.id);
 const hasWarning = checkWarning(member.id);
 return { ...member, loadStatus, hasWarning };
 });
});
const calculateLoadStatus = (memberId) => {
 const today = formatDateStr(new Date());
 const todayTasks = teamScheduleTasks.filter(t => t.memberId === memberId && t.date === today);
 const totalHours = todayTasks.reduce((sum, t) => sum + t.duration, 0);
 if (totalHours >= 10)
 return 'red';
 if (totalHours >= 8)
 return 'yellow';
 return 'green';
};
const checkWarning = (memberId) => {
 const recentDays = [];
 const today = new Date();
 for (let i = 0; i < 3; i++) {
 const d = new Date(today);
 d.setDate(d.getDate() - i);
 recentDays.push(formatDateStr(d));
 }
 const tasksInPeriod = teamScheduleTasks.filter(t => t.memberId === memberId && recentDays.includes(t.date));
 const daysWithTasks = new Set(tasksInPeriod.map(t => t.date)).size;
 if (daysWithTasks === 0)
 return true;
 const totalHours = tasksInPeriod.reduce((sum, t) => sum + t.duration, 0);
 if (totalHours / 3 >= 10)
 return true;
 return false;
};
const isBottleneck = (dateStr) => {
 return false;
};
const getTasksForMember = (memberId, dateStr) => {
 let tasks = teamScheduleTasks.filter(t => t.memberId === memberId && t.date === dateStr);
 if (filterProject.value) {
 tasks = tasks.filter(t => t.project === filterProject.value);
 }
 return tasks;
};
const getTasksForMemberAtHour = (memberId, dateStr, hour) => {
 return teamScheduleTasks.filter(t => {
 return t.memberId === memberId && 
 t.date === dateStr && 
 t.startHour === hour;
 });
};
const showTaskDetail = (task) => {
 selectedTask.value = task;
 showDetailDrawer.value = true;
};
const handleDragStart = (event, task, member) => {
 draggingTask.value = task;
 sourceMember.value = member;
 event.dataTransfer.effectAllowed = 'move';
};
const showTooltip = (event, task) => {
 if (task.overdue) {
 tooltipText.value = task.note;
 tooltipPosition.value = { x: event.clientX, y: event.clientY };
 tooltipVisible.value = true;
 }
};
const hideTooltip = () => {
 tooltipVisible.value = false;
};
const markAttention = () => {
 ElMessage.success('已标记为关注任务');
};
const rejectTask = () => {
 if (!leaderComment.value.trim()) {
 ElMessage.warning('请填写打回原因');
 return;
 }
 ElMessage.success('任务已打回，员工将收到通知');
 showDetailDrawer.value = false;
};
const approveTask = () => {
 if (selectedTask.value) {
 selectedTask.value.confirmed = true;
 ElMessage.success('任务已确认通过');
 }
 showDetailDrawer.value = false;
};
const confirmDispatch = () => {
 if (!dispatchForm.value.targetMember) {
 ElMessage.warning('请选择目标员工');
 return;
 }
 if (!dispatchForm.value.reason) {
 ElMessage.warning('请选择调度原因');
 return;
 }
 ElMessage.success('任务已调度，相关员工将收到通知');
 showDispatchDialog.value = false;
 dispatchForm.value = { targetMember: '', reason: '', note: '' };
};
const getPriorityTagType = (priority) => {
 const map = { high: 'danger', medium: 'warning', low: 'info' };
 return map[priority] || 'info';
};
const getPriorityText = (priority) => {
 const map = { high: '高', medium: '中', low: '低' };
 return map[priority] || priority;
};
const loadData = () => {
};
</script>

<style scoped>
.team-schedule {
  height: calc(100vh - 80px);
  display: flex;
  flex-direction: column;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 0;
  border-bottom: 1px solid #e8e8e8;
  margin-bottom: 16px;
}

.page-header h2 {
  margin: 0;
  font-size: 18px;
}

.header-tools {
  display: flex;
  gap: 12px;
  align-items: center;
}

.swimlane-container {
  flex: 1;
  overflow: auto;
  background: white;
  border-radius: 8px;
  border: 1px solid #e8e8e8;
  display: flex;
  flex-direction: column;
}

.timeline-header {
  display: flex;
  position: sticky;
  top: 0;
  background: white;
  z-index: 10;
}

.employee-column-header {
  width: 160px;
  min-width: 160px;
  padding: 12px;
  border-right: 1px solid #e8e8e8;
  font-weight: 600;
  font-size: 14px;
}

.timeline-grid {
  display: flex;
  flex: 1;
}

.day-column {
  flex: 1;
  min-width: 150px;
  border-right: 1px solid #f0f0f0;
}

.day-column:last-child {
  border-right: none;
}

.day-column.today {
  background: rgba(74, 108, 247, 0.05);
}

.day-column.bottleneck {
  background: repeating-linear-gradient(
    45deg,
    #f5f5f5,
    #f5f5f5 10px,
    #e0e0e0 10px,
    #e0e0e0 20px
  );
}

.swimlane-wrapper {
  display: flex;
  flex-direction: column;
  height: calc(100vh - 200px);
  border: 1px solid #e8e8e8;
  border-radius: 8px;
  overflow: hidden;
}

.top-header {
  display: flex;
  background: #fafafa;
  border-bottom: 1px solid #e8e8e8;
  flex-shrink: 0;
}

.header-left {
  width: 160px;
  min-width: 160px;
  padding: 12px;
  text-align: center;
  font-size: 14px;
  font-weight: 500;
  border-right: 1px solid #e8e8e8;
}

.header-dates {
  flex: 1;
  display: flex;
  overflow-x: auto;
}

.header-day {
  flex: 1;
  min-width: 100px;
  padding: 12px;
  text-align: center;
  border-right: 1px solid #e8e8e8;
}

.header-day:last-child {
  border-right: none;
}

.header-day.today {
  background: rgba(74, 108, 247, 0.1);
}

.day-name {
  display: block;
  font-size: 12px;
  color: #999;
}

.day-date {
  display: block;
  font-size: 14px;
  font-weight: bold;
  margin: 4px 0;
}

.main-content {
  flex: 1;
  overflow: auto;
}

.member-block {
  display: flex;
}

.member-left {
  width: 160px;
  min-width: 160px;
  border-right: 1px solid #e8e8e8;
  flex-shrink: 0;
}

.member-header {
  padding: 8px;
  border-bottom: 1px solid #e8e8e8;
  display: flex;
  align-items: center;
  gap: 8px;
  background: white;
}

.member-header.warning {
  background: rgba(245, 108, 108, 0.05);
}

.avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 12px;
  font-weight: bold;
  flex-shrink: 0;
}

.member-detail {
  flex: 1;
  overflow: hidden;
}

.name {
  display: block;
  font-size: 13px;
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.position {
  display: block;
  font-size: 11px;
  color: #999;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.load-status {
  display: flex;
  align-items: center;
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.load-status.green .status-dot { background: #67c23a; }
.load-status.yellow .status-dot { background: #e6a23c; }
.load-status.red .status-dot { background: #f56c6c; }

.hour-time-cell {
  height: 40px;
  line-height: 40px;
  text-align: center;
  font-size: 11px;
  color: #ccc;
  border-bottom: 1px solid #f5f5f5;
  background: #fafafa;
}

.member-right {
  flex: 1;
  display: flex;
}

.day-column {
  flex: 1;
  min-width: 100px;
  border-right: 1px solid #f5f5f5;
  display: flex;
  flex-direction: column;
}

.day-column:last-child {
  border-right: none;
}

.day-column.today {
  background: rgba(74, 108, 247, 0.03);
}

.hour-cell {
  height: 40px;
  border-bottom: 1px solid #f5f5f5;
  padding: 2px;
  box-sizing: border-box;
}

.task-block {
  width: 100%;
  padding: 2px 4px;
  border-radius: 3px;
  font-size: 11px;
  cursor: move;
  overflow: hidden;
  display: flex;
  align-items: center;
  gap: 4px;
  word-break: break-all;
}

.task-block.high {
  background: rgba(245, 108, 108, 0.25);
  border: 1px solid #f56c6c;
}

.task-block.medium {
  background: rgba(230, 162, 60, 0.2);
  border: 1px solid #e6a23c;
}

.task-block.low {
  background: rgba(144, 147, 153, 0.15);
  border: 1px solid #c0c4cc;
}

.task-block.confirmed {
  border-style: solid;
}

.task-block.draft {
  border-style: dashed;
}

.task-block.overdue {
  border-color: #f56c6c !important;
  border-width: 2px;
}

.task-block.private {
  background: rgba(144, 147, 153, 0.3) !important;
}

.m-tag {
  background: #4a6cf7;
  color: white;
  font-size: 10px;
  font-weight: bold;
  padding: 1px 4px;
  border-radius: 3px;
  margin-right: 4px;
  flex-shrink: 0;
}

.task-title {
  font-size: 11px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.task-block .duration {
  font-size: 10px;
  opacity: 0.8;
}

.tooltip {
  position: fixed;
  background: #333;
  color: white;
  padding: 8px 12px;
  border-radius: 6px;
  font-size: 12px;
  z-index: 9999;
  transform: translate(10px, 10px);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
}

.task-detail {
  padding: 16px;
}

.detail-section {
  margin-bottom: 24px;
}

.detail-section h4 {
  margin: 0 0 12px;
  font-size: 14px;
  font-weight: 600;
  padding-bottom: 8px;
  border-bottom: 1px solid #e8e8e8;
}

.detail-row {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 12px;
}

.detail-row .label {
  width: 80px;
  font-size: 13px;
  color: #999;
  flex-shrink: 0;
}

.detail-row .value {
  flex: 1;
  font-size: 13px;
}

.detail-row .note {
  flex: 1;
  font-size: 13px;
  color: #666;
  margin: 0;
}

.detail-row .el-progress {
  flex: 1;
}

.confirmed-text {
  color: #67c23a;
}

.draft-text {
  color: #e6a23c;
}

.overdue-text {
  color: #f56c6c;
}

.action-buttons {
  display: flex;
  gap: 12px;
  margin-top: 16px;
}

.action-buttons .el-button {
  flex: 1;
}
</style>
