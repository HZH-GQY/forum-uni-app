import { computed, reactive } from 'vue'

const state = reactive({
  id: uni.getStorageSync('userId') || null,
  nickname: uni.getStorageSync('nickname') || '',
  avatarUrl: uni.getStorageSync('avatarUrl') || '',
  bio: uni.getStorageSync('bio') || '',
  email: uni.getStorageSync('email') || '',
  token: uni.getStorageSync('token') || '',
  tokenHeader: 'token',
})

export const userState = state
export const isLoggedIn = computed(() => Boolean(state.token))

export function setAuth({ id, nickname, token }) {
  state.id = id
  state.nickname = nickname || ''
  state.token = token || ''
  uni.setStorageSync('userId', state.id)
  uni.setStorageSync('nickname', state.nickname)
  uni.setStorageSync('token', state.token)
}

export function setProfile({ avatarUrl, bio, email, nickname }) {
  if (avatarUrl !== undefined) state.avatarUrl = avatarUrl
  if (bio !== undefined) state.bio = bio
  if (email !== undefined) state.email = email
  if (nickname !== undefined) state.nickname = nickname
  uni.setStorageSync('avatarUrl', state.avatarUrl)
  uni.setStorageSync('bio', state.bio)
  uni.setStorageSync('email', state.email)
  uni.setStorageSync('nickname', state.nickname)
}

export function logout() {
  state.id = null
  state.nickname = ''
  state.avatarUrl = ''
  state.bio = ''
  state.email = ''
  state.token = ''
  uni.removeStorageSync('userId')
  uni.removeStorageSync('nickname')
  uni.removeStorageSync('avatarUrl')
  uni.removeStorageSync('bio')
  uni.removeStorageSync('email')
  uni.removeStorageSync('token')
}

export function ensureLogin() {
  if (!state.token) {
    uni.showToast({ title: '请先登录', icon: 'none' })
    setTimeout(() => {
      uni.navigateTo({ url: '/pages/user/login' })
    }, 300)
    return false
  }
  return true
}
