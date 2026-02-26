const { Course, Review, User, Sequelize } = require('../models')
const Op = Sequelize.Op

module.exports = {
    // แสดงรายการทั้งหมด + ค้นหา
    async index(req, res) {
        try {
            let courses = null
            const search = req.query.search
            if (search) {
                courses = await Course.findAll({
                    where: {
                        [Op.or]: [
                            { title: { [Op.like]: `%${search}%` } },
                            { category: { [Op.like]: `%${search}%` } }
                        ]
                    }
                })
            } else {
                courses = await Course.findAll({
                    order: [['createdAt', 'DESC']]
                })
            }
            res.send(courses)
        } catch (err) {
            res.status(500).send({ error: 'เกิดข้อผิดพลาดในการดึงข้อมูล' })
        }
    },

    // สร้างรายวิชา
    async create(req, res) {
        try {
            const course = await Course.create(req.body)
            res.send(course)
        } catch (err) {
            res.status(500).send({ error: 'ไม่สามารถสร้างรายวิชาได้' })
        }
    },

    // แก้ไขรายวิชา
    async put(req, res) {
        try {
            await Course.update(req.body, {
                where: { id: req.params.courseId }
            })
            res.send(req.body)
        } catch (err) {
            res.status(500).send({ error: 'แก้ไขไม่สำเร็จ' })
        }
    },

    // ลบรายวิชา
    async remove(req, res) {
        try {
            const course = await Course.findByPk(req.params.courseId)
            if (!course) return res.status(403).send({ error: 'ไม่พบรายวิชา' })
            await course.destroy()
            res.send(course)
        } catch (err) {
            res.status(500).send({ error: 'ลบไม่สำเร็จ' })
        }
    },

    // ✨✨✨ จุดแก้ Error 500 (Show) ✨✨✨
    async show(req, res) {
        try {
            const course = await Course.findByPk(req.params.courseId, {
                include: [
                    {
                        model: Review,
                        // ไม่ต้องใส่ as: 'reviews' ระบบจะรู้เองว่าเป็น Reviews (เติม s)
                        include: [{ model: User, attributes: ['name', 'lastname'] }]
                    }
                ],
                order: [[ Review, 'createdAt', 'DESC' ]] 
            })

            if (!course) return res.status(404).send({ error: 'ไม่พบรายวิชา' })

            // คำนวณสถิติเบื้องต้นส่งกลับไปด้วย
            const courseJSON = course.toJSON()
            // ถ้าไม่มี Reviews ให้เป็น array ว่าง
            const reviews = courseJSON.Reviews || [] 
            
            const totalReviews = reviews.length
            const avgRating = totalReviews > 0 
                ? (reviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews).toFixed(1) 
                : 0
            
            const stats = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }
            reviews.forEach(r => { if(stats[r.rating] !== undefined) stats[r.rating]++ })

            res.send({
                course: courseJSON,
                avgRating,
                totalReviews,
                stats
            })
        } catch (err) {
            console.log(err)
            res.status(500).send({ error: 'Error loading course' })
        }
    }
}