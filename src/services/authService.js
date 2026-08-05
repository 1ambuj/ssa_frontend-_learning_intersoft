import { apiRequest } from './api'

export function loginRequest(email, password) {
  return apiRequest('/auth/login', {
    method: 'POST',
    body: { email, password },
  })
}

export function getMeRequest(token) {
  return apiRequest('/auth/me', {
    method: 'GET',
    token,
  })
}

export function logoutRequest(token) {
  return apiRequest('/auth/logout', {
    method: 'POST',
    token,
  })
}
