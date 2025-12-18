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
  padding: 40rpx;
  margin-bottom: 32rpx;
  border: none;
  background: #ffffff;
  box-shadow: var(--shadow-sm);
  transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
}

/* 移除硬性的边框条，改用更隐晦的侧边线 */
.card::before {
  width: 6rpx;
  background: var(--primary);
  opacity: 0.6;
}

.card:active {
  transform: scale(0.98); /* 点击缩放反馈 */
  box-shadow: var(--shadow-md);
}

.title {
  font-size: 36rpx;
  color: #1e293b;
  font-weight: 600;
  margin-bottom: 20rpx;
}

.summary {
  color: #64748b;
  font-size: 28rpx;
  line-height: 1.6;
  /* 限制行数，保持整洁 */
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
}

.meta {
  border-top: 1rpx solid #f8fafc;
  padding-top: 24rpx;
  margin-top: 24rpx;
}

.author {
  color: var(--primary);
  background: #f5f3ff;
  font-size: 22rpx;
  padding: 6rpx 16rpx;
  font-weight: 500;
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
  font-variant-numeric: tabular-nums; /* 等宽数字显示更整齐 */
}
</style>
