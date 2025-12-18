<template>
  <view class="page page-padding">
    <view class="header">
      <view class="title">我的帖子</view>
      <view class="subtitle">查看并管理你发布的内容</view>
    </view>
    <view class="list">
      <PostCard
        v-for="item in posts"
        :key="item.id"
        :post="item"
        @click="goDetail(item.id)"
      />
      <view v-if="!posts.length && !loading" class="empty">暂无帖子</view>
      <view v-if="loading" class="loading">加载中...</view>
      <view v-if="canLoadMore && !loading" class="load-more" @click="loadMore">加载更多</view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'
import { onPullDownRefresh, onReachBottom, onShow } from '@dcloudio/uni-app'
import PostCard from '@/components/PostCard.vue'
import { getMyPosts } from '@/api/user'
import { ensureLogin } from '@/store/user'

const posts = ref([])
const page = ref(1)
const pageSize = ref(10)
const total = ref(0)
const loading = ref(false)

const canLoadMore = computed(() => posts.value.length < total.value)

async function fetchPosts(append = false) {
  if (!ensureLogin()) return
  loading.value = true
  try {
    const res = await getMyPosts({ page: page.value, pageSize: pageSize.value })
    total.value = res.total || 0
    const records = res.records || []
    posts.value = append ? posts.value.concat(records) : records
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
  fetchPosts(true)
}

function goDetail(id) {
  uni.navigateTo({ url: `/pages/post/detail?id=${id}` })
}

onShow(() => {
  page.value = 1
  fetchPosts(false)
})

onPullDownRefresh(() => {
  page.value = 1
  fetchPosts(false)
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
.list {
  min-height: 200rpx;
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
