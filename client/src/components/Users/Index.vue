<template>
  <div class="user-container">
    <h2>Get all users</h2>
    <div class="action-menu">
      <button v-on:click="navigateTo('/user/create')">สร้างผู้ใช้</button>
      <button v-on:click="logout">Logout</button>
    </div>
    
    <h4>จำนวนผู้ใช้งาน {{users.length}}</h4>
    
    <table class="user-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>ชื่อ-นามสกุล</th>
          <th>Email</th>
          <th>จัดการข้อมูล</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="user in users" v-bind:key="user.id">
          <td>{{ user.id }}</td>
          <td>{{ user.name }} - {{ user.lastname }}</td>
          <td>{{ user.email }}</td>
          <td>
            <button v-on:click="navigateTo('/user/'+ user.id)">ดูข้อมูล</button>
            <button v-on:click="navigateTo('/user/edit/'+ user.id)">แก้ไข</button>
            <button v-on:click="deleteUser(user)">ลบ</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
import UsersService from '../../services/UsersService'
// 2. นำเข้า Store เพื่อใช้เคลียร์ Token (ใช้ .. สองครั้งเพื่อถอยกลับไปหาโฟลเดอร์ stores)
import { useAuthenStore } from '../../stores/authen'

export default {
    data () {
        return {
            users: []
        }
    },
    async created () {
        try {
            this.users = (await UsersService.index()).data
            console.log(this.users)
        } catch (error) {
            console.log(error)
        }
    },

  methods: {
    // 3. ฟังก์ชันสำหรับออกจากระบบ
    logout() {
      const authenStore = useAuthenStore()
      authenStore.setToken(null) // ล้าง Token
      authenStore.setUser(null)  // ล้างข้อมูล User
      // สั่งให้เปลี่ยนหน้าไปที่ route ชื่อ 'login'
      this.$router.push({ name: 'login' }) 
    },
    navigateTo(route) {
      this.$router.push(route);
    },
    async deleteUser(user){
      let result = confirm("คุณต้องการลบข้อมูลใช่หรือไม่?") // เพิ่ม confirm ให้นิดนึงกันพลาดครับ
      if(result){
        try {
            await UsersService.delete(user)
            this.refreshData()
        } catch (err) {
            console.log(err)
        }
      }
    },
    async refreshData(){
      this.users = (await UsersService.index()).data
    }
  },

};
</script>

<style scoped>
.user-container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 20px;
}
.action-menu {
  margin-bottom: 20px;
}
.user-table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 10px;
}
.user-table th, .user-table td {
  border: 1px solid #ddd;
  padding: 12px;
  text-align: left;
}
.user-table th {
  background-color: #f4f4f4;
  font-weight: bold;
}
.user-table tr:hover {
  background-color: #f9f9f9;
}
button {
  margin-right: 5px;
  cursor: pointer;
}
</style>