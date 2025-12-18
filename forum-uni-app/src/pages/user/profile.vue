<template>
  <view class="page page-padding">
    <view class="card profile-card" v-if="isLogin">
      <view class="header">
        <image v-if="profile.avatarUrl" :src="profile.avatarUrl" class="avatar" mode="aspectFill" />
        <view v-else class="avatar placeholder">{{ avatarText }}</view>
        <view class="info">
          <view class="name">{{ profile.nickname || '未设置昵称' }}</view>
          <view class="email">{{ profile.email || '未绑定邮箱' }}</view>
        </view>
        <button size="mini" class="ghost-btn" @click="goLogin">切换账号</button>
      </view>
      <view class="stats">
        <view class="stat">
          <view class="stat-number">{{ profile.postCount ?? 0 }}</view>
          <view class="stat-label">帖子</view>
        </view>
      </view>
    </view>

    <view class="card profile-card" v-else>
      <view class="title">未登录</view>
      <view class="subtitle">登录后可查看个人资料、发布与回复</view>
      <button class="primary-btn submit" @click="goLogin">去登录</button>
    </view>

    <view v-if="isLogin" class="card nav-card">
      <view class="nav-item" @click="goEditProfile">
        <view class="nav-icon">✏️</view>
        <view class="nav-content">
          <view class="nav-title">编辑资料</view>
          <view class="nav-desc">修改昵称、头像和个性签名</view>
        </view>
        <view class="nav-arrow">›</view>
      </view>
      <view class="nav-item" @click="goChangePassword">
        <view class="nav-icon">🔒</view>
        <view class="nav-content">
          <view class="nav-title">修改密码</view>
          <view class="nav-desc">更新账号登录密码</view>
        </view>
        <view class="nav-arrow">›</view>
      </view>
      <view class="nav-item" @click="goMyPosts">
        <view class="nav-icon">📝</view>
        <view class="nav-content">
          <view class="nav-title">我的帖子</view>
          <view class="nav-desc">查看我发布的所有帖子</view>
        </view>
        <view class="nav-arrow">›</view>
      </view>
      <view class="nav-item" @click="goMyReplies">
        <view class="nav-icon">💬</view>
        <view class="nav-content">
          <view class="nav-title">我的回复</view>
          <view class="nav-desc">查看我的所有回复记录</view>
        </view>
        <view class="nav-arrow">›</view>
      </view>
      <view class="nav-item danger" @click="doLogout">
        <view class="nav-icon">🚪</view>
        <view class="nav-content">
          <view class="nav-title">退出登录</view>
          <view class="nav-desc">退出当前账号</view>
        </view>
        <view class="nav-arrow">›</view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { computed, reactive } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import { getUserById, logoutRemote } from '@/api/user'
import { userState, setProfile, ensureLogin, logout } from '@/store/user'

const profile = reactive({
  nickname: '',
  avatarUrl: '',
  bio: '',
  email: '',
  postCount: 0,
})

const isLogin = computed(() => Boolean(userState.token))
const avatarText = computed(() => (profile.nickname ? profile.nickname.slice(0, 1) : '我'))

async function loadProfile() {
  if (!userState.id) return
  try {
    const data = await getUserById(userState.id)
    Object.assign(profile, data || {})
    setProfile(data || {})
  } catch (e) {
    console.error(e)
  }
}

async function doLogout() {
  try {
    await logoutRemote()
  } catch (e) {
    console.warn('logout remote failed', e)
  }
  logout()
  uni.showToast({ title: '已退出', icon: 'none' })
  setTimeout(() => {
    uni.switchTab({ url: '/pages/home/index' })
  }, 200)
}

function goEditProfile() {
  if (!ensureLogin()) return
  uni.navigateTo({ url: '/pages/user/edit-profile' })
}

function goChangePassword() {
  if (!ensureLogin()) return
  uni.navigateTo({ url: '/pages/user/change-password' })
}

function goMyPosts() {
  if (!ensureLogin()) return
  uni.navigateTo({ url: '/pages/user/posts' })
}

function goMyReplies() {
  if (!ensureLogin()) return
  uni.navigateTo({ url: '/pages/user/replies' })
}

function goLogin() {
  uni.navigateTo({ url: '/pages/user/login' })
}

onShow(() => {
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

.profile-card {
  padding: 40rpx;
  margin-bottom: 24rpx;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
  background: var(--card);
}

.form-card {
  padding: 32rpx;
  margin-bottom: 24rpx;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
  background: var(--card);
}

.header {
  display: flex;
  align-items: center;
  gap: 24rpx;
  margin-bottom: 8rpx;
}

.avatar {
  width: 120rpx;
  height: 120rpx;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: 4rpx solid #fff;
  box-shadow: 0 8rpx 20rpx rgba(102, 126, 234, 0.3);
}

.avatar.placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  color: #fff;
  font-size: 48rpx;
}

.info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8rpx;
}

.name {
  font-size: 38rpx;
  font-weight: 700;
  color: var(--text);
}

.email {
  color: var(--muted);
  font-size: 26rpx;
}

.ghost-btn {
  background: var(--primary-light);
  color: var(--primary);
  border: none;
  border-radius: 999rpx;
  font-weight: 500;
  padding: 16rpx 28rpx;
  font-size: 26rpx;
  box-shadow: 0 2rpx 8rpx rgba(79, 70, 229, 0.15);
}

.stats {
  display: flex;
  margin-top: 32rpx;
  padding: 24rpx;
  background: linear-gradient(135deg, #f8f9ff 0%, #f0f4ff 100%);
  border-radius: var(--radius-md);
}

.stat {
  flex: 1;
  text-align: center;
}

.stat-number {
  font-size: 44rpx;
  font-weight: 700;
  color: var(--primary);
  margin-bottom: 8rpx;
}

.stat-label {
  color: var(--muted);
  font-size: 26rpx;
}

.title {
  font-size: 36rpx;
  font-weight: 700;
  margin-bottom: 8rpx;
  color: var(--text);
}

.subtitle {
  color: var(--muted);
  margin-bottom: 24rpx;
  font-size: 28rpx;
  line-height: 1.5;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 12rpx;
  margin-bottom: 24rpx;
}

.label {
  color: var(--text);
  font-size: 28rpx;
  font-weight: 600;
}

.input {
  padding: 24rpx;
  border-radius: var(--radius-md);
  background: #fff;
  border: 2rpx solid var(--border);
  font-size: 30rpx;
  transition: all 0.2s ease;
}

.input:focus {
  border-color: var(--primary);
  box-shadow: 0 0 0 4rpx rgba(79, 70, 229, 0.1);
}

.textarea {
  min-height: 200rpx;
  padding: 24rpx;
  border-radius: var(--radius-md);
  background: #fff;
  border: 2rpx solid var(--border);
  font-size: 30rpx;
  line-height: 1.6;
  transition: all 0.2s ease;
}

.textarea:focus {
  border-color: var(--primary);
  box-shadow: 0 0 0 4rpx rgba(79, 70, 229, 0.1);
}

.submit {
  margin-top: 8rpx;
  height: 96rpx;
  line-height: 96rpx;
  font-size: 32rpx;
  font-weight: 600;
}

.nav-card {
  display: flex;
  flex-direction: column;
  gap: 2rpx;
  padding: 0;
  background: var(--card);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
  overflow: hidden;
}

.nav-item {
  display: flex;
  align-items: center;
  padding: 32rpx 28rpx;
  background: #fff;
  transition: all 0.2s ease;
  border-bottom: 1rpx solid var(--border);
}

.nav-item:last-child {
  border-bottom: none;
}

.nav-item:active {
  background: var(--bg);
}

.nav-item.danger {
  background: #fef2f2;
}

.nav-item.danger:active {
  background: #fee2e2;
}

.nav-icon {
  font-size: 44rpx;
  margin-right: 24rpx;
}

.nav-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6rpx;
}

.nav-title {
  font-size: 32rpx;
  font-weight: 600;
  color: var(--text);
}

.nav-item.danger .nav-title {
  color: var(--danger);
}

.nav-desc {
  font-size: 24rpx;
  color: var(--muted);
}

.nav-arrow {
  font-size: 48rpx;
  color: var(--muted);
  font-weight: 300;
}
</style>
