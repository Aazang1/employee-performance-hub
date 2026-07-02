<template>
  <div class="login-container">
    <div class="login-card">
      <h2>计划与成果验收管理系统</h2>
      <el-form ref="formRef" :model="form" label-width="80px" class="login-form">
        <el-form-item label="用户名" prop="username">
          <el-input v-model="form.username" placeholder="请输入用户名" />
        </el-form-item>
        <el-form-item label="角色" prop="role">
          <el-select v-model="form.role" placeholder="请选择角色">
            <el-option label="员工" value="employee" />
            <el-option label="领导" value="leader" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleLogin" class="login-btn">登录</el-button>
        </el-form-item>
      </el-form>
      <div class="demo-hint">
        <span>演示账号：</span>
        <span>员工：任意用户名</span>
        <span>领导：任意用户名</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'

const router = useRouter()
const formRef = ref(null)
const form = ref({
  username: '',
  role: 'employee'
})

const handleLogin = () => {
  if (!form.value.username) {
    ElMessage.warning('请输入用户名')
    return
  }
  localStorage.setItem('userRole', form.value.role)
  localStorage.setItem('userName', form.value.username)
  if (form.value.role === 'employee') {
    router.push('/workbench')
  } else {
    router.push('/leader/overview')
  }
}
</script>

<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.login-card {
  width: 400px;
  padding: 40px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
}

.login-card h2 {
  text-align: center;
  margin-bottom: 30px;
  color: #333;
}

.login-btn {
  width: 100%;
}

.demo-hint {
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid #eee;
  font-size: 12px;
  color: #999;
  text-align: center;
}

.demo-hint span {
  margin: 0 8px;
}
</style>