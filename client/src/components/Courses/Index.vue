<template>
  <div class="courses-container">
    <h2>รายชื่อวิชาทั้งหมด</h2>
    
    <div class="search-box">
      <input type="text" v-model="search" placeholder="ค้นหารหัสวิชาหรือชื่อวิชา..." @keyup="refreshData">
    </div>

    <div v-if="courses.length > 0">
      <div v-for="course in courses" :key="course.id" class="course-card">
        <div class="course-info">
          <p><strong>รหัสวิชา:</strong> {{ course.code || course.courseId || '-' }}</p> 
          <p><strong>ชื่อวิชา:</strong> {{ course.name || course.title }}</p>
          <p><strong>หมวดหมู่:</strong> {{ course.category }}</p>
          <div class="reviews-preview" v-if="course.Reviews && course.Reviews.length">
             ⭐ {{ calculateRating(course.Reviews) }} ({{ course.Reviews.length }} รีวิว)
          </div>
        </div>
        
        <div class="course-actions">
          <button @click="navigateTo('/course/' + course.id)">ดูรายละเอียด / รีวิว</button>
        </div>
      </div>
    </div>

    <div v-else class="empty-state">
      ยังไม่มีรายวิชา หรือไม่พบข้อมูลที่ค้นหา
    </div>
  </div>
</template>

<script>

import CoursesService from '../../services/CoursesService'

export default {
  data() {
    return {
      courses: [],
      search: ''
    }
  },
  async created() {
    this.refreshData()
  },
  methods: {
    async refreshData() {
      try {
        const response = await CoursesService.index(this.search)
        this.courses = response.data
      } catch (error) {
        console.log(error)
      }
    },
    navigateTo(route) {
      this.$router.push(route)
    },
    // ฟังก์ชันคำนวณดาวเฉลี่ยสำหรับโชว์หน้า List (ถ้า Backend ส่ง Reviews มาด้วย)
    calculateRating(reviews) {
      if (!reviews || reviews.length === 0) return 0
      const sum = reviews.reduce((a, b) => a + b.rating, 0)
      return (sum / reviews.length).toFixed(1)
    }
  }
}
</script>

<style>

</style>