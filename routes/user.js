const express = require("express");
const router = express.Router();
const userController = require("../controllers/User.js");

router.post("/createuser", userController.createUser);
router.get("/getallusers", userController.getAllUsers);
router.get("/getuser/:id", userController.getUser);
router.put("/updateuser/:id", userController.updateUser);
router.delete("/deleteuser/:id", userController.deleteUser);

module.exports = router;
