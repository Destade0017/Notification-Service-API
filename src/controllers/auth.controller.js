import { User } from "../models/User.js";
import mongoose from "mongoose";

//register a new user
export const registerUser = async (req, res, next) => {
    try {
        const { name, email, password, phoneNumber } = req.body;

        //basic validation
        if(!name || !email ||!password || !phoneNumber){
            return res.status(400).json({
                success: false,
                message: "Incomplete Credentials"
            })
        }

        //check if user exists before 
        const exisitingUser = await User.findOne({ email });

        if(exisitingUser) {
            return res.status(404).json({
                success: false,
                message: "User exisits already"
            })
        }

        const user = await User.create({
            name,
            email,
            password,
            phoneNumber,
        });

        user.password = undefined;

        return res.status(201).json({
            success: true,
            message: "User successfully created!",
            user,
        })

    } catch (error) {
        next(error);
    }
}

//login user
export const loginUser = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        //basic validation
        if(!email || !password){
            return res.status(400).json({
                success: false,
                message: 'All fields are required',
            })
        }

        //check if email exist 
        const user = await User.findOne({email}).select("-password");

        if(!user){
            return res.status(404).json({
                success: false,
                message: 'User not found',
            })
        }

        //compare password
        const isMatch = await user.comparePassword(password);
        if(!isMatch){
            return res.status(401).json({
                success: false,
                message: 'Invalid credentials',
            })
        }

        return res.status(200).json({
            success: true,
            message: "User successfully logged in!",
            data: user
        });
    } catch (error) {
        next(error)
    }
}