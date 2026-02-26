module.exports = (sequelize, DataTypes) => {
    const Review = sequelize.define('Review', {
        rating: { // คะแนน 1-5 ดาว
            type: DataTypes.INTEGER,
            allowNull: false,
            validate: { min: 1, max: 5 }
        },
        comment: { // คอมเมนต์
            type: DataTypes.TEXT,
            allowNull: false
        },
        userId: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        courseId: {
            type: DataTypes.INTEGER,
            allowNull: false
        }
    }, {
        indexes: [
            {
                unique: true,
                fields: ['userId', 'courseId'] // จำกัด 1 คนต่อ 1 รีวิวต่อวิชา
            }
        ]
    })

    Review.associate = function (models) {
        Review.belongsTo(models.User, { foreignKey: 'userId' })
        Review.belongsTo(models.Course, { foreignKey: 'courseId' })
    }

    return Review
}