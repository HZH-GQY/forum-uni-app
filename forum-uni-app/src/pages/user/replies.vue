<template>
  <view class="page page-padding">
    <view class="header">
      <view class="title">我的回复</view>
      <view class="subtitle">查看你在帖子下的所有回复</view>
    </view>
    <view class="list">
      <view v-for="item in replies" :key="item.replyId" class="card reply-card">
        <view class="post-title">{{ item.postTitle }}</view>
        <view class="meta">
          <text>作者：{{ item.postAuthorName || '未知' }}</text>
          <text class="time">{{ formatDate(item.replyUpdatedAt || item.replyCreatedAt) }}</text>
        </view>
        <view class="content">{{ item.replyContentMarkdown }}</view>
        <view class="actions">
          <button size="mini" class="primary-btn action-btn" @click="goPost(item.postId)">
            查看帖子
          </button>
        </view>
      </view>
      <view v-if="!replies.length && !loading" class="empty">暂无回复</view>
      <view v-if="loading" class="loading">加载中...</view>
      <view v-if="canLoadMore && !loading" class="load-more" @click="loadMore">加载更多</view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'
import { onPullDownRefresh, onReachBottom, onShow } from '@dcloudio/uni-app'
import { getMyReplies } from '@/api/user'
import { ensureLogin } from '@/store/user'
import { formatDate } from '@/utils/time'

const replies = ref([])
const page = ref(1)
const pageSize = ref(10)
const total = ref(0)
const loading = ref(false)

const canLoadMore = computed(() => replies.value.length < total.value)

async function fetchReplies(append = false) {
  if (!ensureLogin()) return
  loading.value = true
  try {
    const res = await getMyReplies({ page: page.value, pageSize: pageSize.value })
    total.value = res.total || 0
    const records = res.records || []
    replies.value = append ? replies.value.concat(records) : records
  } catch (e) {
    console.error(e)
  } finally {
    loading.value = false
    uni.stopPullDownRefresh()
  }
}

function loadMore() {
  if (!canLoadMore.value) return
  page.value += 1
  fetchReplies(true)
}

function goPost(id) {
  uni.navigateTo({ url: `/pages/post/detail?id=${id}` })
}

onShow(() => {
  page.value = 1
  fetchReplies(false)
})

onPullDownRefresh(() => {
  page.value = 1
  fetchReplies(false)
})

onReachBottom(() => {
  loadMore()
})
</script>

<style scoped>
.header {
  margin-bottom: 24rpx;
  padding: 24rpx;
  background: var(--card);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
}
.title {
  font-size: 40rpx;
  font-weight: 700;
  color: var(--text);
}
.subtitle {
  color: var(--muted);
  margin-top: 8rpx;
  font-size: 28rpx;
  line-height: 1.5;
}
.reply-card {
  padding: 28rpx;
  margin-bottom: 20rpx;
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-sm);
}
.post-title {
  font-size: 32rpx;
  font-weight: 700;
  margin-bottom: 12rpx;
  color: var(--text);
  line-height: 1.4;
}
.meta {
  display: flex;
  justify-content: space-between;
  color: var(--muted);
  font-size: 26rpx;
  margin-bottom: 16rpx;
  padding-bottom: 12rpx;
  border-bottom: 1rpx solid var(--border);
}
.time {
  color: var(--muted);
}
.content {
  color: var(--text-secondary);
  font-size: 28rpx;
  line-height: 1.7;
}
.actions {
  margin-top: 16rpx;
  display: flex;
  justify-content: flex-end;
}
.action-btn {
  padding: 12rpx 28rpx;
  border-radius: var(--radius-sm);
  font-size: 26rpx;
}
.empty,
.loading {
  text-align: center;
  color: var(--muted);
  padding: 60rpx 0;
  font-size: 28rpx;
}
.load-more {
  text-align: center;
  color: var(--primary);
  font-weight: 600;
  padding: 32rpx 0;
  font-size: 28rpx;
  background: var(--card);
  border-radius: var(--radius-md);
  margin-top: 16rpx;
  box-shadow: var(--shadow-sm);
}
.load-more:active {
  background: var(--primary-light);
}
</style>
