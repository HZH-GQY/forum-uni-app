<template>
  <view class="page page-padding">
    <view class="card login-card">
      <view class="title">欢迎回来</view>
      <view class="muted">使用邮箱登录，继续浏览与发布</view>
      <view class="field">
        <view class="label">邮箱</view>
        <input v-model="form.email" class="input" placeholder="请输入邮箱" />
      </view>
      <view class="field">
        <view class="label">密码</view>
        <input v-model="form.password" class="input" password placeholder="请输入密码" />
      </view>
      <button class="primary-btn submit" @click="doLogin">登录</button>
    </view>
  </view>
</template>

<script setup>
import { reactive } from 'vue'
import { login, getUserById } from '@/api/user'
import { setAuth, setProfile } from '@/store/user'

const form = reactive({
  email: '',
  password: '',
})

async function doLogin() {
  if (!form.email || !form.password) {
    uni.showToast({ title: '请输入邮箱和密码', icon: 'none' })
    return
  }
  try {
    const res = await login(form)
    setAuth(res)
    if (res.id) {
      const profile = await getUserById(res.id)
      setProfile(profile)
    }
    uni.showToast({ title: '登录成功', icon: 'success' })
    setTimeout(() => {
      uni.switchTab({ url: '/pages/home/index' })
    }, 300)
  } catch (e) {
    console.error(e)
  }
}
</script>

<style scoped>
.login-card {
  padding: 40rpx;
  display: flex;
  flex-direction: column;
  gap: 24rpx;
  margin-top: 80rpx;
  background: var(--card);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
}
.title {
  font-size: 44rpx;
  font-weight: 700;
  color: var(--text);
  margin-bottom: 8rpx;
}
.field {
  display: flex;
  flex-direction: column;
  gap: 12rpx;
}
.label {
  font-size: 28rpx;
  font-weight: 600;
  color: var(--text-secondary);
}
.input {
  padding: 20rpx 24rpx;
  border-radius: var(--radius-md);
  background: var(--bg);
  border: 2rpx solid var(--border);
  font-size: 30rpx;
  transition: all 0.2s ease;
}
.input:focus {
  border-color: var(--primary);
  background: #fff;
  box-shadow: 0 0 0 4rpx rgba(79, 70, 229, 0.1);
}
.submit {
  margin-top: 16rpx;
  height: 96rpx;
  line-height: 96rpx;
  font-size: 32rpx;
  border-radius: var(--radius-md);
}
</style>
