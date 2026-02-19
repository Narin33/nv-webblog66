import Api from './Api' // แก้จาก '@/services/Api' เพื่อความแม่นยำ

export default {
    index () {
        return Api().get('blogs') // เรียก /blogs ตาม Server
    },
    show (blogId) {
        return Api().get('blog/' + blogId)
    },
    post (blog) {
        return Api().post('blog', blog)
    },
    put (blog) {
        return Api().put('blog/' + blog.id, blog)
    },
    delete (blog) {
        return Api().delete('blog/' + blog.id)
    }
}