import API from './axios'

export const sendOtp = (email) => API.post('/user/login', { email })
export const verifyOtp = (email, otp) => API.post('/user/verify', { email, otp })
export const getProfile = () => API.get('/user/profile')
