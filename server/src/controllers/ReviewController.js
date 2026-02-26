const { Review, Course, User } = require('../models')

module.exports = {
    // 1. ✨ แสดงรีวิวทั้งหมด (จำเป็นต้องมี เพื่อแก้ Error 500/TypeError ใน routes.js)
    async index(req, res) {
        try {
            const reviews = await Review.findAll({
                // ดึงข้อมูล User และ Course มาแสดงด้วย (จะได้รู้ว่าใครรีวิววิชาอะไร)
                include: [
                    { model: User, attributes: ['name', 'lastname'] },
                    { model: Course, attributes: ['title'] } 
                ],
                order: [['createdAt', 'DESC']] // เรียงจากใหม่ไปเก่า
            })
            res.send(reviews)
        } catch (err) {
            res.status(500).send({ error: 'เกิดข้อผิดพลาดในการดึงข้อมูลรีวิว' })
        }
    },

    // 2. สร้างรีวิวใหม่ (โค้ดเดิมของคุณ: มีเช็คซ้ำ)
    async create(req, res) {
        try {
            // เช็คว่าเคยรีวิววิชานี้ไปหรือยัง
            const existingReview = await Review.findOne({
                where: {
                    userId: req.body.userId,
                    courseId: req.body.courseId
                }
            })

            if (existingReview) {
                return res.status(400).send({ error: 'คุณได้รีวิววิชานี้ไปแล้ว' })
            }

            const review = await Review.create(req.body)
            res.send(review)
        } catch (err) {
            res.status(500).send({ error: 'เกิดข้อผิดพลาดในการส่งรีวิว' })
        }
    },

    // 3. ลบรีวิว (โค้ดเดิมของคุณ: Admin)
    async remove(req, res) {
        try {
            const review = await Review.findByPk(req.params.reviewId)
            if (!review) {
                return res.status(404).send({ error: 'ไม่พบรีวิวที่ต้องการลบ' })
            }
            await review.destroy()
            res.send({ message: 'ลบรีวิวเรียบร้อยแล้ว' })
        } catch (err) {
            res.status(500).send({ error: 'ไม่สามารถลบรีวิวได้' })
        }
    }
}