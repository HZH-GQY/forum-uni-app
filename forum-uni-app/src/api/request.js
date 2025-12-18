// 请求封装：统一 baseURL、token 头、错误提示与 401 处理
import { userState, logout } from '@/store/user'

// TODO: 根据部署环境调整后端地址
const BASE_URL = 'http://localhost:8080'

const DEFAULT_HEADERS = {
  'Content-Type': 'application/json',
}

function handleUnauthorized() {
  logout()
  uni.showToast({ title: '请先登录', icon: 'none' })
  setTimeout(() => {
    uni.navigateTo({ url: '/pages/user/login' })
  }, 300)
}

export function request({ url, method = 'GET', data = {}, params = {} }) {
  const token = userState.token
  const header = { ...DEFAULT_HEADERS }
  if (token) header[userState.tokenHeader] = token

  const queryParts = []
  Object.keys(params || {}).forEach((key) => {
    const value = params[key]
    if (value === undefined || value === null || value === '') return
    if (Array.isArray(value)) {
      value.forEach((item) => {
        queryParts.push(`${encodeURIComponent(key)}=${encodeURIComponent(item)}`)
      })
    } else {
      queryParts.push(`${encodeURIComponent(key)}=${encodeURIComponent(value)}`)
    }
  })
  const queryString = queryParts.join('&')

  const finalUrl = queryString ? `${BASE_URL}${url}?${queryString}` : `${BASE_URL}${url}`

  return new Promise((resolve, reject) => {
    uni.request({
      url: finalUrl,
      method,
      data,
      header,
      success: ({ statusCode, data: resData }) => {
        if (statusCode === 401) {
          handleUnauthorized()
          return reject(new Error('Unauthorized'))
        }
        if (statusCode >= 500) {
          uni.showToast({ title: '服务异常', icon: 'none' })
          return reject(new Error('Server Error'))
        }

        // 后端统一结构 { code, msg, data }
        if (resData && resData.code === 1) {
          resolve(resData.data ?? resData)
        } else {
          const msg = resData?.msg || '请求失败'
          uni.showToast({ title: msg, icon: 'none' })
          reject(new Error(msg))
        }
      },
      fail: (err) => {
        uni.showToast({ title: '网络异常', icon: 'none' })
        reject(err)
      },
    })
  })
}
