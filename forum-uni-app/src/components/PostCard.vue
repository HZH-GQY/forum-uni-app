<template>
  <view class="card" @click="$emit('click')">
    <view class="title">{{ post.title }}</view>
    <view class="summary">{{ post.questionSummary || '暂无摘要' }}</view>
    <view class="meta">
      <text class="author">{{ post.author || '匿名' }}</text>
      <text class="dot">·</text>
      <text class="info">回复 {{ post.replyCount ?? 0 }}</text>
      <text class="dot">·</text>
      <text class="info">浏览 {{ post.viewCount ?? 0 }}</text>
      <text class="time">{{ displayTime }}</text>
    </view>
  </view>
</template>

<script setup>
import { computed } from 'vue'
import { formatDate } from '@/utils/time'

const props = defineProps({
  post: {
    type: Object,
    default: () => ({}),
  },
})

const displayTime = computed(() => formatDate(props.post.updatedAt || props.post.createdAt))
</script>

<style scoped>
.card {
  padding: 32rpx;
  margin-bottom: 24rpx;
  border-radius: var(--radius-lg);
  background: #fff;
  border: 3rpx solid #e2e8f0;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  position: relative;
}

.card::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 8rpx;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: var(--radius-lg) 0 0 var(--radius-lg);
}

.card:active {
  transform: translateY(-4rpx);
  box-shadow: 0 8rpx 24rpx rgba(102, 126, 234, 0.2);
  border-color: #c7d2fe;
}

.title {
  font-size: 34rpx;
  font-weight: 700;
  color: var(--text);
  margin-bottom: 16rpx;
  line-height: 1.5;
  padding-left: 8rpx;
}

.summary {
  font-size: 28rpx;
  color: var(--text-secondary);
  line-height: 1.7;
  margin-bottom: 20rpx;
  padding-left: 8rpx;
}

.meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16rpx;
  color: var(--muted);
  font-size: 24rpx;
  padding: 16rpx 8rpx 0;
  border-top: 2rpx solid #f1f5f9;
}

.author {
  font-weight: 600;
  color: var(--primary);
  background: var(--primary-light);
  padding: 4rpx 12rpx;
  border-radius: 999rpx;
}

.dot {
  color: #cbd5e1;
}

.info {
  color: var(--muted);
  display: flex;
  align-items: center;
  gap: 4rpx;
}

.time {
  margin-left: auto;
  color: var(--muted);
  font-size: 22rpx;
}
</style>
