import { request } from './request'

export function listPosts(params = {}) {
  return request({ url: '/post/posts', method: 'GET', params })
}

export function getPost(id) {
  return request({ url: `/post/${id}`, method: 'GET' })
}

export function createPost(data) {
  return request({ url: '/post/posts', method: 'POST', data })
}

export function updatePost(data) {
  return request({ url: '/post', method: 'PUT', data })
}

export function deletePosts(ids = []) {
  return request({ url: '/post', method: 'DELETE', params: { ids } })
}

export function updatePostStatus(status, id) {
  return request({ url: `/post/status/${status}`, method: 'PUT', params: { id } })
}

export function listReplies(postId) {
  return request({ url: `/post/${postId}/replies`, method: 'GET' })
}

export function createReply(postId, data) {
  return request({ url: `/post/${postId}/replies`, method: 'POST', data })
}

export function toggleReplyLike(replyId) {
  return request({ url: `/post/replies/${replyId}/like`, method: 'POST' })
}
