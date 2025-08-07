const User = require("../models/user.js");

exports.createUser = async(req, res) => {
    try {
        console.log(req.body)
        const {name, email} = req.body;
        if(!name){
            return res.status(400).json({message: "Name is required", data:{}});
        }
         if(!email){
            return res.status(400).json({message: "Email is required", data:{}});
        }
        const user = await User.create(req.body);
        return res.status(201).json({message: "User created successfully", data:user});
    } catch (error) {
        console.log(error, "error");
        return res.status(500).json({message: "Internal Server Error", data:{}});
    }
};

exports.getAllUsers = async(req, res) => {
    try {
         const allUsers = await User.findAll();
         return res.status(200).json({message: "Users fetched successfully", data: allUsers});
    } catch (error) {
        console.log("error", error);
        return res.status(500).json({message: "Internal Server Error", data: {}});
    }
};

exports.updateUser = async(req, res) => {
    try {
        const {id} = req.params;
        const [updated] = await User.update(req.body, {where: {id}});
        if(updated) {
            const updatedUser = await User.findByPk(id);
            return res.status(200).json({message:"User updated successfully", data: updatedUser});
         }
    } catch (error) {
        console.log("error", error);
        return res.status(500).json({message: "Internal Server Error", data: {}});
    }
};

exports.getUser = async(req, res) => {
    try {
        const {id} = req.params;
        const userData = await User.findByPk(id);
        return res.status(200).json({message:"User data fetched successfully", data: userData});
    } catch (error) {
        console.log("error", error);
        return res.status(500).json({message:"Internal Server Error", data: {}});
    }
}

exports.deleteUser = async(req, res) => {
    try {
        const {id} = req.params;
        const deleted = await User.destroy({where: {id}});
        if(deleted){
            return res.status(200).json({message: "User deleted successfully", data:{}});
        } else {
            return res.status(404).json({message: "User not found", data:{}});
        }

    } catch (error) {
        console.log("error", error);
        return res.status(500).json({message: "Internal Server Error", data:{}});
    }
}
