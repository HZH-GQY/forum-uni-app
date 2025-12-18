<template>
  <view class="page page-padding">
    <view class="form card">
      <view class="header">
        <view class="title">编辑资料</view>
        <view class="muted">完善你的个人信息</view>
      </view>
      <view class="field">
        <view class="label">昵称</view>
        <input v-model="form.nickname" class="input" placeholder="填写昵称" />
      </view>
      <view class="field">
        <view class="label">头像 URL</view>
        <input v-model="form.avatarUrl" class="input" placeholder="图片链接" />
      </view>
      <view class="field">
        <view class="label">个性签名</view>
        <textarea v-model="form.bio" class="textarea" placeholder="一句话介绍你自己" />
      </view>
      <button class="primary-btn submit" @click="saveProfile">保存资料</button>
    </view>
  </view>
</template>

<script setup>
import { reactive } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { getUserById, updateProfile } from '@/api/user'
import { userState, setProfile, ensureLogin } from '@/store/user'

const form = reactive({
  nickname: '',
  avatarUrl: '',
  bio: '',
})

async function loadProfile() {
  if (!userState.id) return
  try {
    const data = await getUserById(userState.id)
    form.nickname = data.nickname || ''
    form.avatarUrl = data.avatarUrl || ''
    form.bio = data.bio || ''
  } catch (e) {
    console.error(e)
  }
}

async function saveProfile() {
  if (!ensureLogin()) return
  if (!form.nickname.trim()) {
    uni.showToast({ title: '请填写昵称', icon: 'none' })
    return
  }
  try {
    await updateProfile({
      nickname: form.nickname,
      avatarUrl: form.avatarUrl,
      bio: form.bio,
    })
    setProfile(form)
    uni.showToast({ title: '保存成功', icon: 'success' })
    setTimeout(() => {
      uni.navigateBack()
    }, 500)
  } catch (e) {
    console.error(e)
  }
}

onLoad(() => {
  if (ensureLogin()) {
    loadProfile()
  }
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

.textarea {
  min-height: 200rpx;
  padding: 28rpx;
  background: #fafbff;
  border-radius: var(--radius-md);
  border: 3rpx solid #d1d9e6;
  font-size: 32rpx;
  line-height: 1.7;
  transition: all 0.2s ease;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.04);
  color: var(--text);
}

.textarea::placeholder {
  color: #a0aec0;
}

.textarea:focus {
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
