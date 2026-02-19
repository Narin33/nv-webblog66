<template>
    <div>
      <input type="file" @change="onFileChange" accept="image/*" />
  
      <div v-if="previewImage">
        <img :src="previewImage" width="200" />
        <p>{{ uploadStatus }}</p>
      </div>
    </div>
  </template>
  
  <script>
  import UploadService from '../../services/UploadService'
  
  export default {
    data () {
      return {
        previewImage: null,
        uploadStatus: ''
      }
    },
    methods: {
      async onFileChange (e) {
        const file = e.target.files[0]
        if (!file) return
  
        this.previewImage = URL.createObjectURL(file)
        this.uploadStatus = 'Uploading...'
  
        const formData = new FormData()
        formData.append('image', file)
  
        try {
          const response = await UploadService.upload(formData)
  
          this.uploadStatus = 'Upload Success'
          this.$emit('uploaded', response.data.filename)
        } catch (err) {
          this.uploadStatus = 'Upload Failed'
        }
      }
    }
  }
  </script>
  