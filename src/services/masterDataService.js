import { apiRequest } from './api'

function buildQuery(params = {}) {
  const query = new URLSearchParams()

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      query.set(key, value)
    }
  })

  const text = query.toString()
  return text ? `?${text}` : ''
}

export const employeeCategoryApi = {
  list: (token, params) =>
    apiRequest(`/employee-categories${buildQuery(params)}`, { token }),
  getById: (token, id) =>
    apiRequest(`/employee-categories/${id}`, { token }),
  create: (token, body) =>
    apiRequest('/employee-categories', { method: 'POST', token, body }),
  update: (token, id, body) =>
    apiRequest(`/employee-categories/${id}`, { method: 'PUT', token, body }),
  remove: (token, id) =>
    apiRequest(`/employee-categories/${id}`, { method: 'DELETE', token }),
}

export const courseCategoryApi = {
  list: (token, params) =>
    apiRequest(`/course-categories${buildQuery(params)}`, { token }),
  getById: (token, id) =>
    apiRequest(`/course-categories/${id}`, { token }),
  create: (token, body) =>
    apiRequest('/course-categories', { method: 'POST', token, body }),
  update: (token, id, body) =>
    apiRequest(`/course-categories/${id}`, { method: 'PUT', token, body }),
  remove: (token, id) =>
    apiRequest(`/course-categories/${id}`, { method: 'DELETE', token }),
}

export const courseSubCategoryApi = {
  list: (token, params) =>
    apiRequest(`/course-subcategories${buildQuery(params)}`, { token }),
  getById: (token, id) =>
    apiRequest(`/course-subcategories/${id}`, { token }),
  create: (token, body) =>
    apiRequest('/course-subcategories', { method: 'POST', token, body }),
  update: (token, id, body) =>
    apiRequest(`/course-subcategories/${id}`, { method: 'PUT', token, body }),
  remove: (token, id) =>
    apiRequest(`/course-subcategories/${id}`, { method: 'DELETE', token }),
}
