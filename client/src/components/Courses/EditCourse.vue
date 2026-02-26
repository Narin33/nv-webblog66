<template>
    <div>
      <h1>แก้ไขรายวิชา</h1>
      <form v-on:submit.prevent="editCourse" v-if="course">
        <p>รหัสวิชา: <input type="text" v-model="course.code" required></p>
        <p>ชื่อวิชา: <input type="text" v-model="course.name" required></p>
        <p>หมวดหมู่: <input type="text" v-model="course.category"></p>
        <p>รายละเอียด:<br>
          <textarea v-model="course.description" rows="5" cols="50"></textarea>
        </p>
        <p>
          <button type="submit">บันทึกการแก้ไข</button>
          <button type="button" @click="navigateTo('/courses')">ยกเลิก</button>
        </p>
      </form>
    </div>
  </template>
  
  <script>
  import CoursesService from '../../services/CoursesService'
  
  export default {
    data() {
      return {
        course: null
      }
    },
    async created() {
      try {
        const courseId = this.$route.params.courseId
        const response = await CoursesService.show(courseId)
        // เนื่องจาก .show ส่งกลับมาเป็น {course, avgRating, stats} 
        // เราจึงเลือกเอาแค่ก้อนข้อมูล course มาใส่ในฟอร์ม
        this.course = response.data.course
      } catch (err) {
        console.log(err)
      }
    },
    methods: {
      async editCourse() {
        try {
          await CoursesService.put(this.course)
          this.$router.push({ name: 'courses' })
        } catch (err) {
          console.log(err)
        }
      },
      navigateTo(route) {
        this.$router.push(route)
      }
    }
  }
  </script>