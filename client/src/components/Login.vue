<template>
  <div>
    <h1>Login</h1>
    <form v-on:submit.prevent="onLogin">
      <p>Username: <input type="email" v-model="email" /></p>
      <p>Password: <input type="password" v-model="password" /></p>
      <p>
        <button type="submit">Login</button>
        <button v-on:click.prevent="navigateTo('/user/create')">Create User</button>
      </p>
    </form>
    <div class="error" v-if="error">{{ error }}</div>
  </div>
</template>

<script>
import AuthenService from '../services/AuthenService'
import { useAuthenStore } from '../stores/authen'

export default {
  data() {
    return {
      email: '',
      password: '',
      error: null
    }
  },
  methods: {
    async onLogin() {
      try {
        const response = await AuthenService.login({
          email: this.email,
          password: this.password
        })

        // 1. เก็บลง Store (Pinia)
        const authenStore = useAuthenStore()
        authenStore.setToken(response.data.token)
        authenStore.setUser(response.data.user)

        // 2. *** เก็บลง LocalStorage (สำคัญมาก เพื่อให้ App.vue และ Router ตรวจสอบสิทธิ์ได้) ***
        localStorage.setItem('jwt', response.data.token)
        localStorage.setItem('user', JSON.stringify(response.data.user))

        // 3. ตรวจสอบว่าต้องไปหน้าไหนต่อ
        const redirectPath = this.$route.query.redirect
        if (redirectPath) {
            this.$router.push(redirectPath)
        } else {
            // ไปหน้า Courses เป็นค่าเริ่มต้น
            this.$router.push({ name: 'courses' })
        }

      } catch (error) {
        console.log(error)
        this.error = error.response ? error.response.data.error : error.message
      }
    },
    navigateTo(route) {
      this.$router.push(route)
    }
  }
}
</script>

<style scoped>
.error {
  color: red;
}
button {
    margin: 0 5px;
}
</style>