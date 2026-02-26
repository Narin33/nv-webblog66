const fs = require('fs')
const path = require('path')
const Sequelize = require('sequelize')
const config = require('../config/config')
const db = {}

const sequelize = new Sequelize(
    config.db.database,
    config.db.user,
    config.db.password,
    config.db.options
)

fs.readdirSync(__dirname)
    .filter((file) =>
        file !== 'index.js'
    )
    .forEach((file) => {
        const model = require(path.join(__dirname, file))(sequelize, Sequelize.DataTypes)
        db[model.name] = model
    })

Object.keys(db).forEach((modelName) => {
    if (db[modelName].associate) {
        db[modelName].associate(db)
    }
})

// ✨✨✨ แก้ไขตรงนี้ (ระบุ foreignKey) ✨✨✨
db.Course.hasMany(db.Review, { foreignKey: 'courseId' })
db.Review.belongsTo(db.Course, { foreignKey: 'courseId' })

db.User.hasMany(db.Review, { foreignKey: 'userId' })
db.Review.belongsTo(db.User, { foreignKey: 'userId' })
// ✨✨✨ จบส่วนที่แก้ไข ✨✨✨

db.sequelize = sequelize
db.Sequelize = Sequelize

module.exports = db