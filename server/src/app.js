const express = require('express')
const cors = require('cors')
const { sequelize } = require('./models')
const config = require('./config/config')

const app = express()

// Middleware setup
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cors())

// ✨✨✨ แก้ไขจุดนี้: ชี้ไปที่ public/uploads (ลบคำว่า assets ออก) ✨✨✨
app.use('/uploads', express.static('public/uploads'))

require('./userPassport')
require('./routes')(app)

const port = config.port

sequelize.sync({ force: false })
    .then(() => {
        app.listen(port, '0.0.0.0', () => {
            console.log('Server running on port ' + port)
        })
    })