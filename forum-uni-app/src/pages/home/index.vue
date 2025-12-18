<template>
  <view class="page page-padding">
    <view class="hero card">
      <view class="hero-content">
        <view class="hero-text">
          <view class="eyebrow">社区</view>
          <view class="title">论坛广场</view>
          <view class="subtitle">提问、分享、讨论，保持专注与克制的阅读体验。</view>
        </view>
        <view class="user-chip" v-if="userState.nickname">
          <view class="avatar">{{ avatarText }}</view>
          <view class="user-info">
            <view class="name">{{ userState.nickname }}</view>
            <view class="status">已登录</view>
          </view>
        </view>
      </view>
    </view>

    <view class="search card">
      <view class="inputs">
        <input v-model="query.title" type="text" placeholder="按标题搜索" class="input" />
        <input v-model="query.contentMarkdown" type="text" placeholder="按内容搜索" class="input" />
        <input v-model="query.author" type="text" placeholder="按作者搜索" class="input" />
      </view>
      <view class="search-actions">
        <button class="primary-btn btn" @click="fetchPosts">搜索</button>
        <button class="ghost-btn btn" @click="resetFilter">清空</button>
      </view>
    </view>

    <view class="list">
      <PostCard
        v-for="item in posts"
        :key="item.id"
        :post="item"
        @click="goDetail(item.id)"
      />
      <view v-if="!loading && posts.length === 0" class="empty">暂无帖子，去发布第一条吧</view>
      <view v-if="loading" class="loading">加载中...</view>
    </view>
  </view>
</template>

<script setup>
import { onMounted, ref, computed } from 'vue'
import { onPullDownRefresh } from '@dcloudio/uni-app'
import PostCard from '@/components/PostCard.vue'
import { listPosts } from '@/api/post'
import { userState } from '@/store/user'

const posts = ref([])
const loading = ref(false)
const query = ref({
  title: '',
  contentMarkdown: '',
  author: '',
})

const avatarText = computed(() => (userState.nickname ? userState.nickname.slice(0, 1) : '访客'))

async function fetchPosts() {
  loading.value = true
  try {
    posts.value = await listPosts(query.value)
  } catch (e) {
    console.error(e)
  } finally {
    loading.value = false
    uni.stopPullDownRefresh()
  }
}

function resetFilter() {
  query.value = { title: '', contentMarkdown: '', author: '' }
  fetchPosts()
}

function goDetail(id) {
  uni.navigateTo({ url: `/pages/post/detail?id=${id}` })
}

onMounted(() => {
  fetchPosts()
})

// 下拉刷新
onPullDownRefresh(() => {
  fetchPosts()
})
</script>

<style scoped>
.page {
  min-height: 100vh;
}
.hero {
  padding: 40rpx;
  margin-bottom: 24rpx;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
  overflow: hidden;
}

.hero-content {
  display: flex;
  flex-direction: column;
  gap: 32rpx;
}

.hero-text {
  display: flex;
  flex-direction: column;
  gap: 12rpx;
  text-align: center;
}

.eyebrow {
  font-size: 26rpx;
  letter-spacing: 4rpx;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.85);
  font-weight: 600;
}

.title {
  font-size: 52rpx;
  font-weight: 700;
  color: #ffffff;
  letter-spacing: 2rpx;
}

.subtitle {
  color: rgba(255, 255, 255, 0.95);
  margin-top: 8rpx;
  font-size: 28rpx;
  line-height: 1.6;
}

.user-chip {
  display: flex;
  align-items: center;
  gap: 20rpx;
  padding: 24rpx 32rpx;
  background: rgba(255, 255, 255, 0.98);
  border-radius: var(--radius-lg);
  box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.15);
}

.avatar {
  width: 80rpx;
  height: 80rpx;
  line-height: 80rpx;
  text-align: center;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #fff;
  font-weight: 700;
  font-size: 36rpx;
  flex-shrink: 0;
  box-shadow: 0 4rpx 12rpx rgba(102, 126, 234, 0.3);
}

.user-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6rpx;
}

.name {
  font-weight: 700;
  color: var(--text);
  font-size: 32rpx;
}

.status {
  font-size: 24rpx;
  color: var(--muted);
}
.search {
  padding: 28rpx;
  border-radius: var(--radius-lg);
  background: var(--card);
  border: 1rpx solid var(--border);
  margin-bottom: 24rpx;
  display: flex;
  flex-direction: column;
  gap: 20rpx;
  box-shadow: var(--shadow-sm);
}
.inputs {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16rpx;
}
.input {
  padding: 20rpx 24rpx;
  border-radius: var(--radius-md);
  background: var(--bg);
  border: 2rpx solid var(--border);
  font-size: 28rpx;
  transition: all 0.2s ease;
}
.input:focus {
  border-color: var(--primary);
  background: #fff;
}
.search-actions {
  display: flex;
  gap: 16rpx;
}
.btn {
  flex: 1;
  height: 88rpx;
  line-height: 88rpx;
  border-radius: var(--radius-md);
  font-size: 30rpx;
}
.list {
  margin-top: 8rpx;
}
.empty,
.loading {
  text-align: center;
  color: var(--muted);
  padding: 60rpx 0;
  font-size: 28rpx;
}
/* 增加页面整体呼吸感 */
.page-padding {
  padding: 32rpx;
}

.hero {
  padding: 60rpx 40rpx;
  background: radial-gradient(circle at top right, #818cf8, #6366f1);
  position: relative;
  z-index: 1;
  border-radius: 40rpx;
}

/* 增加背景装饰圆圈，提升细节感 */
.hero::after {
  content: "";
  position: absolute;
  top: -100rpx;
  right: -100rpx;
  width: 300rpx;
  height: 300rpx;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  z-index: -1;
}

.title {
  font-size: 56rpx;
  letter-spacing: -1rpx; /* 紧凑的字间距更有高级感 */
  text-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.user-chip {
  /* 磨砂玻璃效果 */
  background: rgba(255, 255, 255, 0.8) !important;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.3) !important;
}

.search {
  margin-top: -30rpx; /* 负外边距让搜索框悬浮在 Hero 之上，增加层次感 */
  z-index: 10;
  border-radius: var(--radius-lg);
  padding: 32rpx;
}

.input {
  background: #f1f5f9;
  border: 2rpx solid transparent;
}

.input:focus {
  background: #fff;
  border-color: var(--primary);
  box-shadow: 0 0 0 4rpx var(--primary-light);
}
</style>
