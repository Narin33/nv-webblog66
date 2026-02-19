<template>
  <div>
    <h1>Create Blog</h1>

    <form @submit.prevent="createBlog">

      <!-- Title -->
      <p>
        title:
        <input type="text" v-model="blog.title">
      </p>

      <!-- Upload Thumbnail -->
      <upload-image @uploaded="onUploaded"></upload-image>

      <!-- CKEditor -->
      <p>content:</p>
      <ckeditor
        :editor="editor"
        v-model="blog.content"
        :config="editorConfig">
      </ckeditor>

      <!-- Category -->
      <p>
        category:
        <input type="text" v-model="blog.category">
      </p>

      <!-- Status -->
      <p>
        status:
        <input type="text" v-model="blog.status">
      </p>

      <p>
        <button type="submit">create blog</button>
      </p>

    </form>
  </div>
</template>

<script>
import BlogsService from '../../services/BlogsService'
import ClassicEditor from '@ckeditor/ckeditor5-build-classic'
import UploadImage from '../Utils/Upload.vue'

export default {
  components: {
    UploadImage
  },
  data () {
    return {
      editor: ClassicEditor,
      editorConfig: {
        toolbar: [
          'heading',
          '|',
          'bold',
          'italic',
          'link',
          'bulletedList',
          'numberedList',
          'blockQuote'
        ]
      },
      blog: {
        title: '',
        thumbnail: 'null',   
        content: '',
        category: '',
        status: 'saved'
      }
    }
  },
  methods: {

    // รับชื่อไฟล์จาก Upload.vue
    onUploaded (filename) {
      this.blog.thumbnail = filename
      console.log('Thumbnail set to:', filename)
    },

    async createBlog () {
      try {
        await BlogsService.post(this.blog)
        this.$router.push({
          name: 'blogs'
        })
      } catch (err) {
        console.log(err)
      }
    }
  }
}
</script>
