const UserController = require('./controllers/UserController')
const UserAuthenController = require('./controllers/UserAuthenController')
const BlogController = require('./controllers/BlogController')

const UploadController = require('./controllers/UploadController')   // 👈 เพิ่ม
const fileUpload = require('./middleware/fileUpload')                // 👈 เพิ่ม

module.exports = (app) => {

    /* --- User Management & Authen --- */
    app.get('/users', UserController.index)
    app.post('/user', UserController.create)
    app.put('/user/:userId', UserController.put)
    app.delete('/user/:userId', UserController.remove)
    app.get('/user/:userId', UserController.show)
    app.post('/login', UserAuthenController.login)
    app.post('/register', UserAuthenController.register)

    /* --- Blog Management --- */
    app.get('/blogs', BlogController.index)
    app.post('/blog', BlogController.create)
    app.put('/blog/:blogId', BlogController.put)
    app.delete('/blog/:blogId', BlogController.remove)
    app.get('/blog/:blogId', BlogController.show)

    /* --- Upload --- */
    app.post('/upload', fileUpload, UploadController.upload)   // 👈 เพิ่มตรงนี้
}
