import { request } from './request'

export function login(data) {
  return request({ url: '/user/user/login', method: 'POST', data })
}

export function logoutRemote() {
  return request({ url: '/user/user/logout', method: 'POST' })
}

export function getUserById(id) {
  return request({ url: `/user/mine/${id}`, method: 'GET' })
}

export function getMyPosts(params) {
  return request({ url: '/user/mine/post', method: 'GET', params })
}

export function getMyReplies(params) {
  return request({ url: '/user/mine/replies', method: 'GET', params })
}

export function updateProfile(data) {
  return request({ url: '/user/mine', method: 'PUT', data })
}

export function updatePassword(data) {
  return request({ url: '/user/mine/update', method: 'PUT', data })
}
