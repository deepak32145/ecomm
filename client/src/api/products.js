import API from './axios'

export const getProducts = (params) => API.get('/products/all', { params })
export const getSingleProduct = (id) => API.get(`/product/single/${id}`)
export const createProduct = (formData) => API.post('/product/new', formData)
export const updateProduct = (id, data) => API.post(`/product/update/${id}`, data)
export const updateProductImages = (id, formData) => API.post(`/product/updateimage/${id}`, formData)
export const deleteProduct = (id) => API.delete(`/product/delete/${id}`)
