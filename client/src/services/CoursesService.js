import Api from './Api' // ใช้ relative path

export default {
    index (search) {
        return Api().get('courses', {
            params: { search: search }
        })
    },
    show (courseId) {
        return Api().get(`course/${courseId}`)
    },
    post (course) {
        return Api().post('course', course)
    },
    put (course) {
        return Api().put(`course/${course.id}`, course)
    },
    delete (courseId) {
        return Api().delete(`course/${courseId}`)
    }
}