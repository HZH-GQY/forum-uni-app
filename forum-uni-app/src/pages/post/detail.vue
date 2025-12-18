<template>
  <view class="page page-padding">
    <view v-if="post" class="card article">
      <view class="title">{{ post.title }}</view>
      <view class="meta">
        <text class="author">{{ post.author || '匿名' }}</text>
        <text class="dot">·</text>
        <text>浏览 {{ post.viewCount ?? 0 }}</text>
        <text class="dot">·</text>
        <text>回复 {{ post.replyCount ?? 0 }}</text>
        <text class="time">{{ displayTime }}</text>
      </view>
      <view class="content">{{ post.contentMarkdown }}</view>
    </view>

    <view class="reply-section card">
      <view class="section-title">
        <text>回复</text>
        <text class="muted">共 {{ replies.length }} 条</text>
      </view>
      <ReplyItem
        v-for="item in replies"
        :key="item.replyId"
        :reply="item"
        @like="handleLike(item)"
      />
      <view v-if="!replies.length" class="empty">还没有回复，快来写第一条吧</view>
    </view>

    <view class="editor card">
      <view class="section-title">发布回复</view>
      <textarea
        v-model="replyContent"
        placeholder="写下你的回复..."
        class="textarea"
        :auto-height="true"
      />
      <button class="primary-btn submit" @click="submitReply">发布</button>
    </view>
  </view>
</template>

<script setup>
import { computed, ref } from 'vue'
import { onLoad, onPullDownRefresh } from '@dcloudio/uni-app'
import ReplyItem from '@/components/ReplyItem.vue'
import { getPost, listReplies, createReply, toggleReplyLike } from '@/api/post'
import { ensureLogin } from '@/store/user'
import { formatDate } from '@/utils/time'

const postId = ref(null)
const post = ref(null)
const replies = ref([])
const replyContent = ref('')
const loading = ref(false)

const displayTime = computed(() => formatDate(post.value?.updatedAt || post.value?.createdAt))

async function fetchDetail() {
  if (!postId.value) return
  loading.value = true
  try {
    post.value = await getPost(postId.value)
    replies.value = await listReplies(postId.value)
  } catch (e) {
    console.error(e)
  } finally {
    loading.value = false
  }
}

async function submitReply() {
  if (!ensureLogin()) return
  if (!replyContent.value.trim()) {
    uni.showToast({ title: '请填写回复内容', icon: 'none' })
    return
  }
  try {
    await createReply(postId.value, {
      contentMarkdown: replyContent.value,
      parentReplyId: null,
    })
    replyContent.value = ''
    await fetchDetail()
    uni.showToast({ title: '发布成功', icon: 'success' })
  } catch (e) {
    console.error(e)
  }
}

async function handleLike(item) {
  if (!ensureLogin()) return
  try {
    const liked = await toggleReplyLike(item.replyId)
    if (liked) {
      item.likeCount = (item.likeCount || 0) + 1
    } else {
      item.likeCount = Math.max((item.likeCount || 0) - 1, 0)
    }
  } catch (e) {
    console.error(e)
  }
}

onLoad((options) => {
  postId.value = Number(options?.id)
  if (!postId.value) {
    uni.showToast({ title: '帖子ID无效', icon: 'none' })
    return
  }
  fetchDetail()
})

onPullDownRefresh(() => {
  fetchDetail().finally(() => uni.stopPullDownRefresh())
})
</script>

<style scoped>
.page {
  background: var(--bg);
  padding-bottom: 40rpx;
}

.card {
  background: #fff;
  border: 3rpx solid #e2e8f0;
  border-radius: var(--radius-lg);
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.08);
  padding: 36rpx;
  margin-bottom: 32rpx;
  position: relative;
}

.article {
  padding: 40rpx;
  box-shadow: 0 6rpx 20rpx rgba(0, 0, 0, 0.1);
  border-left: 8rpx solid;
  border-image: linear-gradient(135deg, #667eea 0%, #764ba2 100%) 1;
}

.title {
  font-size: 42rpx;
  font-weight: 700;
  margin-bottom: 20rpx;
  color: var(--text);
  line-height: 1.5;
}

.meta {
  display: flex;
  flex-wrap: wrap;
  gap: 16rpx;
  color: var(--muted);
  margin-bottom: 32rpx;
  padding: 20rpx;
  background: linear-gradient(135deg, #f8f9ff 0%, #f0f4ff 100%);
  border-radius: var(--radius-md);
  font-size: 26rpx;
}

.author {
  font-weight: 600;
  color: var(--primary);
  background: #fff;
  padding: 6rpx 16rpx;
  border-radius: 999rpx;
}

.dot {
  color: #cbd5e1;
}

.time {
  margin-left: auto;
}

.content {
  color: var(--text-secondary);
  line-height: 1.9;
  font-size: 32rpx;
  white-space: pre-wrap;
  padding: 24rpx;
  background: #fafbff;
  border-radius: var(--radius-md);
  border: 2rpx solid #f1f5f9;
}

.reply-section {
  margin-top: 16rpx;
  padding: 36rpx;
  border-left: 8rpx solid #10b981;
}

.reply-section::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 8rpx;
  background: #10b981;
  border-radius: var(--radius-lg) 0 0 var(--radius-lg);
}

.section-title {
  font-size: 36rpx;
  font-weight: 700;
  margin-bottom: 24rpx;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: var(--text);
  padding-bottom: 16rpx;
  border-bottom: 3rpx solid #f1f5f9;
}

.empty {
  color: var(--muted);
  text-align: center;
  padding: 60rpx 0;
  font-size: 28rpx;
  background: #fafbff;
  border-radius: var(--radius-md);
}

.editor {
  margin-top: 16rpx;
  display: flex;
  flex-direction: column;
  gap: 24rpx;
  padding: 36rpx;
  border-left: 8rpx solid #f59e0b;
}

.editor::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 8rpx;
  background: #f59e0b;
  border-radius: var(--radius-lg) 0 0 var(--radius-lg);
}

.editor .section-title {
  font-size: 36rpx;
  margin-bottom: 0;
  border-bottom: none;
}

.textarea {
  width: 100%;
  min-height: 200rpx;
  padding: 28rpx;
  background: #fafbff;
  border-radius: var(--radius-md);
  border: 3rpx solid #d1d9e6;
  font-size: 32rpx;
  line-height: 1.7;
  transition: all 0.2s ease;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.04);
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
  font-weight: 600;
  box-shadow: 0 8rpx 20rpx rgba(79, 70, 229, 0.25);
}

.submit:active {
  transform: translateY(2rpx);
  box-shadow: 0 4rpx 12rpx rgba(79, 70, 229, 0.2);
}
</style>
