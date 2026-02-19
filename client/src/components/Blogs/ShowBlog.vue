<template>
    <div v-if="blog">
      <h1>Show Blog</h1>
      <p>id: {{ blog.id }}</p>
      <p>title: {{ blog.title }}</p>
      <p>content: {{ blog.content }}</p>
      <p>category: {{ blog.category }}</p>
      <p>status: {{ blog.status }}</p>
      <p>
        <button v-on:click="navigateTo('/blog/edit/'+ blog.id)">แก้ไข blog</button>
        <button v-on:click="navigateTo('/blogs')">กลับ</button>
      </p>
    </div>
  </template>
  
  <script>
  import BlogsService from '../../services/BlogsService'
  
  export default {
    data () {
      return {
        blog: null
      }
    },
    async created () {
      let blogId = this.$route.params.blogId
      this.blog = (await BlogsService.show(blogId)).data
    },
    methods: {
      navigateTo (route) {
        this.$router.push(route)
      }
    }
  }
  </script>