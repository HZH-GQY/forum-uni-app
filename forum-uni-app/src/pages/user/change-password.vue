<template>
  <view class="page page-padding">
    <view class="form card">
      <view class="header">
        <view class="title">修改密码</view>
        <view class="muted">请输入当前密码和新密码</view>
      </view>
      <view class="field">
        <view class="label">当前密码</view>
        <input v-model="form.oldPassword" class="input" password placeholder="请输入当前密码" />
      </view>
      <view class="field">
        <view class="label">新密码</view>
        <input v-model="form.newPassword" class="input" password placeholder="请输入新密码" />
      </view>
      <view class="field">
        <view class="label">确认新密码</view>
        <input v-model="form.confirmNewPassword" class="input" password placeholder="再次输入新密码" />
      </view>
      <button class="primary-btn submit" @click="savePassword">更新密码</button>
    </view>
  </view>
</template>

<script setup>
import { reactive } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { updatePassword } from '@/api/user'
import { ensureLogin } from '@/store/user'

const form = reactive({
  oldPassword: '',
  newPassword: '',
  confirmNewPassword: '',
})

async function savePassword() {
  if (!ensureLogin()) return
  if (!form.oldPassword || !form.newPassword || !form.confirmNewPassword) {
    uni.showToast({ title: '请完整填写', icon: 'none' })
    return
  }
  if (form.newPassword !== form.confirmNewPassword) {
    uni.showToast({ title: '两次新密码不一致', icon: 'none' })
    return
  }
  if (form.newPassword.length < 6) {
    uni.showToast({ title: '密码至少6位', icon: 'none' })
    return
  }
  try {
    await updatePassword({
      oldPassword: form.oldPassword,
      newPassword: form.newPassword,
      confirmNewPassword: form.confirmNewPassword,
    })
    uni.showToast({ title: '密码已更新', icon: 'success' })
    setTimeout(() => {
      uni.navigateBack()
    }, 500)
  } catch (e) {
    console.error(e)
  }
}

onLoad(() => {
  ensureLogin()
})
</script>

<style scoped>
.page {
  background: linear-gradient(180deg, #667eea 0%, #764ba2 200rpx, var(--bg) 200rpx);
  min-height: 100vh;
}

.form {
  padding: 40rpx;
  display: flex;
  flex-direction: column;
  gap: 32rpx;
  background: var(--card);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
}

.header {
  display: flex;
  flex-direction: column;
  gap: 12rpx;
  padding-bottom: 24rpx;
  border-bottom: 2rpx solid var(--border);
}

.header .title {
  font-size: 40rpx;
  font-weight: 700;
  color: var(--text);
}

.header .muted {
  font-size: 28rpx;
  line-height: 1.5;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 12rpx;
}

.label {
  font-size: 28rpx;
  font-weight: 600;
  color: var(--text);
  display: flex;
  align-items: center;
  gap: 8rpx;
}

.label::before {
  content: '';
  width: 6rpx;
  height: 28rpx;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 3rpx;
}

.input {
  padding: 28rpx;
  border-radius: var(--radius-md);
  background: #fafbff;
  border: 3rpx solid #d1d9e6;
  font-size: 32rpx;
  transition: all 0.2s ease;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.04);
  color: var(--text);
}

.input::placeholder {
  color: #a0aec0;
}

.input:focus {
  border-color: var(--primary);
  background: #fff;
  box-shadow: 0 0 0 6rpx rgba(79, 70, 229, 0.12), 0 4rpx 12rpx rgba(79, 70, 229, 0.15);
  transform: translateY(-2rpx);
}

.submit {
  height: 100rpx;
  line-height: 100rpx;
  font-size: 34rpx;
  margin-top: 16rpx;
  font-weight: 600;
  box-shadow: 0 8rpx 20rpx rgba(79, 70, 229, 0.25);
}

.submit:active {
  transform: translateY(2rpx);
  box-shadow: 0 4rpx 12rpx rgba(79, 70, 229, 0.2);
}
</style>
