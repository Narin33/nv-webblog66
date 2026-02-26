const UserController = require('./controllers/UserController')
const UserAuthenController = require('./controllers/UserAuthenController')
const BlogController = require('./controllers/BlogController')
const CourseController = require('./controllers/CourseController')
const ReviewController = require('./controllers/ReviewController')
const UploadController = require('./controllers/UploadController') // 1. เรียกใช้ Controller
const upload = require('../middleware/fileUpload') // 2. เรียกใช้ Middleware ที่ชี้ path ถูกต้อง

module.exports = (app) => {
    // --- User & Authen ---
    app.post('/login', UserAuthenController.login)
    app.post('/register', UserAuthenController.register)
    app.get('/users', UserController.index)
    app.get('/user/:userId', UserController.show)
    app.post('/user', UserController.create)
    app.put('/user/:userId', UserController.put)
    app.delete('/user/:userId', UserController.remove)

    // --- Blog ---
    app.get('/blogs', BlogController.index)
    app.get('/blog/:blogId', BlogController.show)
    app.post('/blog', BlogController.create)
    app.put('/blog/:blogId', BlogController.put)
    app.delete('/blog/:blogId', BlogController.remove)

    // --- Course & Review ---
    app.get('/courses', CourseController.index)
    app.get('/course/:courseId', CourseController.show)
    app.post('/course', CourseController.create)
    app.put('/course/:courseId', CourseController.put)
    app.delete('/course/:courseId', CourseController.remove)

    app.get('/reviews', ReviewController.index)
    app.post('/review', ReviewController.create)
    app.delete('/review/:reviewId', ReviewController.remove)

    // --- Upload (แก้ไขจุดนี้สำคัญที่สุด) ---
    // ใช้ upload middleware ที่ถูกต้อง (ซึ่งชี้ไปที่ public/uploads)
    app.post('/upload', upload, UploadController.upload)
}