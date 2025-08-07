const {DataTypes} = require("sequelize");
const sequelize = require("../config/config.js");

const User  = sequelize.define('User', {
    name: {
            type: DataTypes.STRING, 
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    }
},
{timestamps: true}
)

module.exports = User
