module.exports = (sequelize, DataTypes) => {
    const Course = sequelize.define('Course', {
        code: { // รหัสวิชา
            type: DataTypes.STRING,
            unique: true,
            allowNull: false
        },
        name: { // ชื่อวิชา
            type: DataTypes.STRING,
            allowNull: false
        },
        description: DataTypes.TEXT, // รายละเอียดวิชา
        category: DataTypes.STRING    // หมวดหมู่
    })

    Course.associate = function (models) {
        Course.hasMany(models.Review, { foreignKey: 'courseId' })
    }

    return Course
}