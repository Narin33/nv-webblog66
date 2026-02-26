const multer = require('multer')
const path = require('path')

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    // ✨ ชี้ไปที่โฟลเดอร์ public/uploads (ที่มีอยู่จริงตามรูป)
    cb(null, './public/uploads') 
  },
  filename: function (req, file, cb) {
    // ตั้งชื่อไฟล์เป็น เวลาปัจจุบัน + นามสกุลไฟล์เดิม
    cb(null, Date.now() + path.extname(file.originalname))
  }
})

const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|gif/
  const extname = allowedTypes.test(
    path.extname(file.originalname).toLowerCase()
  )
  const mimetype = allowedTypes.test(file.mimetype)

  if (extname && mimetype) {
    return cb(null, true)
  } else {
    cb(new Error('Only images are allowed (jpeg, jpg, png, gif)'))
  }
}

// .single('image') คือ Key ที่ Frontend ต้องส่งมา (ถ้า Vue ใช้ชื่ออื่นจะ Error)
const upload = multer({ 
  storage: storage,
  limits: { fileSize: 2 * 1024 * 1024 }, // จำกัดขนาด 2MB
  fileFilter: fileFilter 
}).single('image') 

module.exports = upload