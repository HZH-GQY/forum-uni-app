<template>
  <view class="page page-padding">
    <view class="form card">
      <view class="header">
        <view class="title">发布帖子</view>
        <view class="muted">保持精简的标题与清晰的问题描述</view>
      </view>
      <view class="field">
        <view class="label">标题</view>
        <input v-model="form.title" class="input" placeholder="输入帖子标题" />
      </view>
      <view class="field">
        <view class="label">问题摘要</view>
        <input v-model="form.questionSummary" class="input" placeholder="一句话描述问题" />
      </view>
      <view class="field">
        <view class="label">正文（Markdown）</view>
        <textarea
          v-model="form.contentMarkdown"
          class="textarea"
          placeholder="描述你的问题或分享内容"
          :auto-height="true"
        />
      </view>
      <button class="primary-btn submit" @click="submit">发布</button>
    </view>
  </view>
</template>

<script setup>
import { reactive } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import { createPost } from '@/api/post'
import { ensureLogin } from '@/store/user'

const form = reactive({
  title: '',
  questionSummary: '',
  contentMarkdown: '',
})

async function submit() {
  if (!ensureLogin()) return
  if (!form.title.trim() || !form.contentMarkdown.trim()) {
    uni.showToast({ title: '标题和正文必填', icon: 'none' })
    return
  }
  try {
    await createPost({
      title: form.title,
      questionSummary: form.questionSummary,
      contentMarkdown: form.contentMarkdown,
    })
    uni.showToast({ title: '发布成功', icon: 'success' })
    setTimeout(() => {
      uni.switchTab({ url: '/pages/home/index' })
    }, 400)
  } catch (e) {
    console.error(e)
  }
}

onShow(() => {
  // 清空状态方便重复发布
  form.title = ''
  form.questionSummary = ''
  form.contentMarkdown = ''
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

.textarea {
  min-height: 360rpx;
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
