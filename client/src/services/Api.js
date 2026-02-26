import axios from 'axios'
import { useAuthenStore } from '../stores/authen'

export default () => {
  const authenStore = useAuthenStore()

  const api = axios.create({
    baseURL: 'http://localhost:8081/',
    headers: {
      Authorization: `Bearer ${authenStore.token}`
    }
  })

  // (เพิ่มเติม) ดักจับ Error กรณี Token หมดอายุ หรือ Server ตอบกลับ 403
  api.interceptors.response.use(
    response => response,
    error => {
      if (error.response && error.response.status === 403) {
        // หาก Token หมดอายุ ให้ทำการ Logout หรือไปหน้า Login
        // authenStore.setToken(null) 
        // authenStore.setUser(null)
      }
      return Promise.reject(error)
    }
  )

  return api
}