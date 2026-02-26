<template>
  <div class="course-container" v-if="courseData">
    <div class="header">
      <h1>
        {{ courseData.course.code || courseData.course.courseId || '' }} : {{ courseData.course.name || courseData.course.title }}
        
        <span v-if="isAdmin" class="admin-controls">
           <button class="btn-warning" @click="$router.push(`/course/edit/${courseData.course.id}`)">Edit</button>
           <button class="btn-danger" @click="deleteCourse(courseData.course.id)">Delete</button>
        </span>
      </h1>

      <p><strong>หมวดหมู่:</strong> {{ courseData.course.category }}</p>
      <div class="content-box">{{ courseData.course.content || courseData.course.description }}</div>
    </div>

    <div class="stats-box">
      <h2>คะแนนเฉลี่ย: {{ courseData.avgRating }} / 5 ⭐</h2>
      <p>จากทั้งหมด {{ courseData.totalReviews }} รีวิว</p>
      <div v-if="courseData.stats">
          <div v-for="n in [5,4,3,2,1]" :key="n" class="bar-row">
          <span class="star-label">{{ n }} ดาว</span>
          <div class="bar-bg">
              <div class="bar-fill" :style="{ width: getBarWidth(courseData.stats[n]) }"></div>
          </div>
          <span>({{ courseData.stats[n] }})</span>
          </div>
      </div>
    </div>

    <hr>

    <div v-if="authenStore.token && !isReviewed" class="form-box">
      <h3>เขียนรีวิวของคุณ</h3>
      <div class="input-group">
        คะแนน: 
        <select v-model="newReview.rating">
          <option v-for="n in 5" :key="n" :value="n">{{ n }} ดาว</option>
        </select>
      </div>
      <textarea v-model="newReview.comment" placeholder="พิมพ์ความเห็นที่นี่..."></textarea>
      <button class="btn-submit" @click="submitReview">ส่งรีวิว</button>
    </div>

    <div v-else-if="isReviewed" class="msg-box success">
      ✅ คุณได้ส่งรีวิวสำหรับวิชานี้เรียบร้อยแล้ว
    </div>

    <div v-else-if="!authenStore.token" class="msg-box warning">
      กรุณา <span class="login-link" @click="navigateToLogin">Login</span> เพื่อเขียนรีวิว
    </div>

    <hr>

    <div class="reviews-list">
      <h3>รีวิวทั้งหมด</h3>
      <div v-if="courseData.course.Reviews && courseData.course.Reviews.length">
          <div v-for="review in courseData.course.Reviews" :key="review.id" class="review-card">
            <div class="review-header">
                <strong>{{ review.User ? review.User.name : 'User' }} ({{ review.rating }} ⭐)</strong>
                
                <button v-if="isAdmin" class="btn-del-review" @click="deleteReview(review.id)">❌ ลบ</button>
            </div>
            
            <p>{{ review.comment }}</p>
            <small>{{ new Date(review.createdAt).toLocaleDateString() }}</small>
          </div>
      </div>
      <div v-else>ยังไม่มีรีวิวสำหรับวิชานี้</div>
    </div>
  </div>
  
  <div v-else style="text-align:center; padding:50px;">
      กำลังโหลดข้อมูล...
  </div>
</template>

<script>
import CoursesService from '../../services/CoursesService'
import ReviewsService from '../../services/ReviewsService'
import { useAuthenStore } from '../../stores/authen'

export default {
  setup() {
    const authenStore = useAuthenStore()
    return { authenStore }
  },
  data() {
    return {
      courseData: null,
      isReviewed: false,
      newReview: { rating: 5, comment: '' }
    }
  },
  computed: {
    // ✨ ฟังก์ชันเช็ค Admin
    isAdmin() {
        if (!this.authenStore.user) return false;
        
        // ถ้า Database เป็น Admin
        if (this.authenStore.user.type === 'admin') return true;
        
        // (ทางเลือก) ถ้าเป็น Email ที่เรากำหนด (เผื่อทดสอบง่ายๆ)
        // if (this.authenStore.user.email === 'admin@gmail.com') return true;

        return false; 
    }
  },
  async created() {
    await this.refreshData()
  },
  methods: {
    navigateToLogin() {
        if (this.$route.params.courseId == 1) {
            this.$router.push({ name: 'login', query: { redirect: '/course/2' } })
        } else {
            this.$router.push({ name: 'login', query: { redirect: this.$route.fullPath } })
        }
    },
    async refreshData() {
      try {
        const id = this.$route.params.courseId
        const res = await CoursesService.show(id)
        this.courseData = res.data
        
        if (this.authenStore.user && this.courseData.course.Reviews) {
          this.isReviewed = this.courseData.course.Reviews.some(
            r => r.userId === this.authenStore.user.id
          )
        }
      } catch (err) { console.error(err) }
    },
    async submitReview() {
      if (!this.newReview.comment) return alert("กรุณาพิมพ์ความเห็น")
      try {
        await ReviewsService.post({
          rating: this.newReview.rating,
          comment: this.newReview.comment,
          userId: this.authenStore.user.id,
          courseId: this.courseData.course.id
        })
        alert("ขอบคุณสำหรับรีวิวครับ!")
        this.newReview.comment = ''
        await this.refreshData()
      } catch (err) { alert("ส่งรีวิวไม่ได้ กรุณาลองใหม่") }
    },
    // ✨ ฟังก์ชันลบรีวิว (Admin)
    async deleteReview(reviewId) {
        if(!confirm("ต้องการลบรีวิวนี้ใช่ไหม?")) return;
        try {
            await ReviewsService.delete(reviewId)
            await this.refreshData() // โหลดข้อมูลใหม่
        } catch (err) {
            alert("ลบไม่สำเร็จ: " + err)
        }
    },
    // ✨ ฟังก์ชันลบรายวิชา (Admin)
    async deleteCourse(courseId) {
        if(!confirm("ยืนยันลบรายวิชานี้? (รีวิวทั้งหมดจะหายไปด้วย)")) return;
        try {
            await CoursesService.delete(courseId)
            this.$router.push({ name: 'courses' }) // ลบเสร็จกลับหน้า Index
        } catch (err) {
            alert("ลบไม่สำเร็จ: " + err)
        }
    },
    getBarWidth(count) {
      if (!this.courseData || !this.courseData.totalReviews) return '0%'
      return (count / this.courseData.totalReviews * 100) + '%'
    }
  }
}
</script>

<style scoped>
.course-container { max-width: 700px; margin: auto; text-align: left; padding: 20px; }
.stats-box { background: #fdfdfd; padding: 20px; border: 1px solid #eee; border-radius: 10px; margin-top:20px; }
.bar-row { display: flex; align-items: center; margin-bottom: 5px; }
.bar-bg { flex-grow: 1; background: #eee; height: 10px; margin: 0 15px; border-radius: 5px; overflow: hidden; }
.bar-fill { background: orange; height: 100%; transition: width 0.3s; }
.star-label { width: 50px; font-size: 0.9em; }
.form-box { background: #f9f9f9; padding: 20px; border-radius: 10px; margin-top: 20px; }
textarea { width: 100%; height: 80px; margin-top: 10px; display: block; border-radius: 5px; border: 1px solid #ccc; padding: 10px; box-sizing: border-box;}
.review-card { border-bottom: 1px solid #eee; padding: 15px 0; }
.msg-box { padding: 15px; border-radius: 5px; margin: 20px 0; text-align: center; }
.success { background: #e8f5e9; color: green; }
.warning { background: #fff3e0; color: orange; }

.login-link { color: #007bff; font-weight: bold; cursor: pointer; text-decoration: underline; }
.login-link:hover { color: #0056b3; }
.btn-submit { background: #42b983; color: white; border: none; padding: 10px 20px; border-radius: 5px; cursor: pointer; margin-top: 10px; font-weight: bold; }
.content-box { margin-top: 10px; line-height: 1.6; }

/* Styles สำหรับ Admin */
.admin-controls { margin-left: 15px; font-size: 0.6em; vertical-align: middle; }
.btn-warning { background: #ffc107; color: #000; border:none; padding: 5px 10px; border-radius: 4px; cursor: pointer; margin-right: 5px; }
.btn-danger { background: #dc3545; color: white; border:none; padding: 5px 10px; border-radius: 4px; cursor: pointer; }
.review-header { display: flex; justify-content: space-between; align-items: center; }
.btn-del-review { background: none; border: 1px solid #dc3545; color: #dc3545; cursor: pointer; border-radius: 4px; padding: 2px 8px; font-size: 0.8em; }
.btn-del-review:hover { background: #dc3545; color: white; }
</style>