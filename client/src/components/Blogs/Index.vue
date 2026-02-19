<template>
  <div>
    <h2>Get all blogs</h2>

    <p>
      <button v-on:click="navigateTo('/blog/create')">
        สร้าง blog
      </button>
    </p>

    <div v-for="blog in blogs" :key="blog.id">

      <p>id: {{ blog.id }}</p>

      <!-- 🔥 แสดงรูป thumbnail -->
      <div v-if="blog.thumbnail && blog.thumbnail !== 'null'">
        <img
          :src="getImageUrl(blog.thumbnail)"
          width="200"
          style="margin-bottom:10px;"
        />
      </div>

      <p>title: {{ blog.title }}</p>

      <p>
        <button v-on:click="navigateTo('/blog/'+ blog.id)">ดู blog</button>
        <button v-on:click="navigateTo('/blog/edit/'+ blog.id)">แก้ไข blog</button>
        <button v-on:click="deleteBlog(blog)">ลบข้อมูล</button>
      </p>

      <hr>
    </div>
  </div>
</template>

<script>
import BlogsService from '../../services/BlogsService'

export default {
  data () {
    return {
      blogs: []
    }
  },

  async created () {
    try {
      this.blogs = (await BlogsService.index()).data
    } catch (error) {
      console.log(error)
    }
  },

  methods: {

    // 🔥 สร้าง URL รูป
    getImageUrl (filename) {
      return 'http://localhost:8081/assets/uploads/' + filename
    },

    navigateTo (route) {
      this.$router.push(route)
    },

    async deleteBlog (blog) {
      if (confirm("Want to delete?")) {
        await BlogsService.delete(blog)
        this.blogs = (await BlogsService.index()).data
      }
    }
  }
}
</script>
