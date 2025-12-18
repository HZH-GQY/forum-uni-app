<template>
  <view class="reply">
    <view class="header">
      <image v-if="reply.authorAvatarUrl" :src="reply.authorAvatarUrl" class="avatar" mode="aspectFill" />
      <view class="header-text">
        <text class="name">{{ reply.authorNickname || '匿名' }}</text>
        <text class="time">{{ displayTime }}</text>
      </view>
      <view class="like" @click.stop="$emit('like')">
        <text class="like-icon">👍</text>
        <text class="like-count">{{ reply.likeCount ?? 0 }}</text>
      </view>
    </view>
    <view class="content">{{ reply.contentMarkdown }}</view>
  </view>
</template>

<script setup>
import { computed } from 'vue'
import { formatDate } from '@/utils/time'

const props = defineProps({
  reply: {
    type: Object,
    default: () => ({}),
  },
})

const displayTime = computed(() => formatDate(props.reply.updatedAt || props.reply.createdAt))
</script>

<style scoped>
.reply {
  padding: 24rpx;
  border-radius: var(--radius-md);
  background: var(--card);
  border: 1rpx solid var(--border);
  margin-bottom: 16rpx;
  box-shadow: var(--shadow-sm);
}
.header {
  display: flex;
  align-items: center;
  gap: 16rpx;
  margin-bottom: 16rpx;
}
.avatar {
  width: 64rpx;
  height: 64rpx;
  border-radius: 50%;
  border: 2rpx solid var(--border);
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
.header-text {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4rpx;
}
.name {
  font-weight: 600;
  color: var(--text);
  font-size: 28rpx;
}
.time {
  font-size: 24rpx;
  color: var(--muted);
}
.like {
  display: flex;
  align-items: center;
  gap: 8rpx;
  padding: 10rpx 16rpx;
  border-radius: var(--radius-sm);
  background: var(--primary-light);
  color: var(--primary);
  border: 2rpx solid transparent;
  transition: all 0.2s ease;
}
.like:active {
  border-color: var(--primary);
  background: #fff;
}
.like-icon {
  font-size: 24rpx;
}
.like-count {
  font-size: 26rpx;
  font-weight: 600;
}
.content {
  color: var(--text-secondary);
  font-size: 28rpx;
  line-height: 1.7;
}
</style>
