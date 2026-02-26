<template>
  <div id="app">
    <div id="nav">
      <router-link :to="{ name: 'home' }">Home</router-link> |
      
      <router-link v-if="isAdmin" :to="{ name: 'users' }">Users</router-link> <span v-if="isAdmin">|</span>

      <router-link v-if="isAdmin" :to="{ name: 'blogs' }">Get all blogs</router-link> <span v-if="isAdmin">|</span>
      
      <router-link :to="{ name: 'courses' }">Courses</router-link> |
      
      <router-link v-if="isAdmin" :to="{ name: 'course-create' }">Add Course</router-link> <span v-if="isAdmin">|</span>
      
      <router-link v-if="!isLogin" :to="{ name: 'login' }">Login</router-link>
      <a v-if="isLogin" @click="logout" style="cursor: pointer; text-decoration: underline;">Logout</a>
    </div>
    
    <router-view/>
  </div>
</template>

<script>
export default {
  name: 'App',
  data() {
    return {
      isLogin: false,
      isAdmin: false
    }
  },
  watch: {
    $route() {
      this.checkLogin()
    }
  },
  created() {
    this.checkLogin()
  },
  methods: {
    checkLogin() {
      // ตรวจสอบ Token
      this.isLogin = !!localStorage.getItem('jwt')
      
      // ตรวจสอบว่าเป็น Admin หรือไม่
      const userString = localStorage.getItem('user')
      if (userString) {
        const user = JSON.parse(userString)
        // เช็คว่า field 'type' ใน database เป็น 'admin' หรือไม่
        if (user.type === 'admin') {
          this.isAdmin = true
        } else {
          this.isAdmin = false
        }
      } else {
        this.isAdmin = false
      }
    },
    logout() {
      localStorage.removeItem('jwt')
      localStorage.removeItem('user')
      this.isLogin = false
      this.isAdmin = false
      this.$router.push({ name: 'login' })
    }
  }
}
</script>

<style>
#app {
  font-family: 'Avenir', Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}

#nav {
  padding: 30px;
}

#nav a {
  font-weight: bold;
  color: #2c3e50;
  text-decoration: none;
  margin: 0 5px;
}

#nav a.router-link-exact-active {
  color: #42b983;
}
</style>