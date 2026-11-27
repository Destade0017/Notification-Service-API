import mongoose from "mongoose";
import { User } from "../models/User.js";


//get a user 
export const getUser = async (req, res, next) => {
    try {
        const { id } = req.params;

        //check if its a valid mongoose id
        if(!mongoose.Types.ObjectId.isValid(id)){
            return res.status(400).json({
                success: false,
                message: "Invalid MONGODB ID"
            })
        }

        //find user by id
        const user = await User.findById(id).select("-password")

        if(!user) {
            return res.status(404).json({
                success: false, 
                message: "User not found!"
            })
        }

        return res.status(200).json({
            success: true,
            message: "User fetched!",
            user
        })
    } catch (error) {
        next(error);
    }
}

//get all users
export const getAllUsers = async (req, res, next) => {
    try {
        const users = await User.find().select("-password");

        return res.status(200).json({
            success: true,
            message: "Users fetched!",
            totalUsers: users.length,
            users,
        });
    } catch (error) {
        next(error);
    }
};

// update user
export const updateUser = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid MONGODB ID",
            });
        }

        const user = await User.findByIdAndUpdate(id, req.body, {
            new: true,
            runValidators: true,
        }).select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found!",
            });
        }

        return res.status(200).json({
            success: true,
            message: "User updated successfully!",
            user,
        });
    } catch (error) {
        next(error);
    }
};

// delete user
export const deleteUser = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid MONGODB ID",
            });
        }

        const user = await User.findByIdAndDelete(id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found!",
            });
        }

        return res.status(200).json({
            success: true,
            message: "User deleted successfully!",
        });
    } catch (error) {
        next(error);
    }
};
