<template>
    <div>
      <h1>เพิ่มรายวิชาใหม่</h1>
      <form v-on:submit.prevent="createCourse">
        <p>รหัสวิชา: <input type="text" v-model="course.code" required></p>
        <p>ชื่อวิชา: <input type="text" v-model="course.name" required></p>
        <p>หมวดหมู่: <input type="text" v-model="course.category"></p>
        <p>รายละเอียด:<br>
          <textarea v-model="course.description" rows="5" cols="50"></textarea>
        </p>
        <p><button type="submit">บันทึกข้อมูล</button></p>
      </form>
    </div>
  </template>
  
  <script>
import CoursesService from '../../services/CoursesService'
  
  export default {
    data() {
      return {
        course: {
          code: '',
          name: '',
          description: '',
          category: ''
        }
      }
    },
    methods: {
      async createCourse() {
        try {
          await CoursesService.post(this.course)
          this.$router.push({ name: 'courses' })
        } catch (err) {
          console.log(err)
        }
      }
    }
  }
  </script>