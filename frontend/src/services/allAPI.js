import apiService from './serviceAPI'

export const getBlogs = async () => {
  return await apiService('GET', '/blogs')
}

export const addBlog = async (reqBody) => {
  return await apiService('POST', '/add', reqBody)
}

export const editBlog = async (id, reqBody) => {
  return await apiService('PUT', `/edit/${id}`, reqBody)
}

export const deleteBlog = async (id) => {
  return await apiService('DELETE', `/delete/${id}`)
}
