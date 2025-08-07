const express = require("express");
const routes = require("./routes/user.js");
const sequelize = require("./config/config.js");
const app = express();

app.use(express.json());
app.use(express.urlencoded({extended:true}))
app.use("/api", routes);

sequelize.authenticate()
.then(() => {
    console.log("Database connected");
    return sequelize.sync({ alter: true });
})
.then(() => {
    app.listen(3000, () => {
      console.log('Server running on http://localhost:3000');
    })
})
.catch(err => console.error('DB error:', err))