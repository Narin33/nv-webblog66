module.exports = {
  upload (req, res) {
    // ตรวจสอบว่ามีไฟล์ส่งมาจริงหรือไม่ (ถ้าชื่อ field ไม่ตรง 'image' จะเข้าเงื่อนไขนี้)
    if (!req.file) {
      return res.status(400).send({
        error: 'No file uploaded or invalid file type.'
      })
    }

    // ส่ง JSON กลับไปบอก Frontend ว่าชื่อไฟล์ที่บันทึกคืออะไร
    res.json({
      filename: req.file.filename
    })
  }
}