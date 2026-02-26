import API from './axios'

export const createOrder = (data) => API.post('/order/new', data)
export const getMyOrders = () => API.get('/orders/my')
export const getAllOrders = () => API.get('/orders/all')
export const updateOrderStatus = (id, status) => API.put(`/order/status/${id}`, { status })
