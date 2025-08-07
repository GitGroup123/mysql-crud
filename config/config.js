const  {Sequelize} = require("sequelize");
const sequelize = new Sequelize("crud_db", "root", "8055@Boss", {
    host: "localhost",
    dialect: "mysql"
})
module.exports = sequelize;