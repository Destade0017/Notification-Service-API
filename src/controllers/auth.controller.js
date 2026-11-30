import { text } from "express";
import { User } from "../models/User.js";
import { emailQueue } from "../queues/email.queue.js";
import { sendEmail } from "../services/email.service.js";

//register a new user
export const registerUser = async (req, res, next) => {
    try {
        const { name, email, password, phoneNumber } = req.body;

        //basic validation
        if (!name || !email || !password || !phoneNumber) {
            return res.status(400).json({
                success: false,
                message: "Incomplete Credentials"
            })
        }

        //check if user exists before 
        const exisitingUser = await User.findOne({ email });

        if (exisitingUser) {
            return res.status(400).json({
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

        const token = user.createToken();

        user.password = undefined;

        // await emailQueue.add("sendWelcomeEmail", {
        //     to: user.email,
        //     subject: "Welcome to Notification Service",
        //     text: `Hello ${user.name}, your account has been created successfully`,
        // });

         await emailQueue.add("sendRegistrationEmail", {
            name: user.name,
            to: user.email,
            subject: user.subject
        });

        return res.status(201).json({
            success: true,
            message: "User successfully created!",
            token,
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
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'All fields are required',
            })
        }

        //check if email exist 
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found',
            })
        }

        //compare password
        const isMatch = await user.comparePasswords(password);
        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: 'Invalid credentials',
            })
        };

        //generate token
        const token = user.createToken();

        user.password = undefined;

        // await sendEmail({
        //     to: user.email,
        //     subject: `${user.name} you have been successfully logged in`,
        //     text: `Hello ${user.name}, you logged in successfully at ${new Date()}`
        // })

          await emailQueue.add("sendWelcomeEmail", {
            name: user.name,
            to: user.email,
            subject: user.subject
        });

        return res.status(200).json({
            success: true,
            message: "User successfully logged in!",
            token,
            data: user
        });
    } catch (error) {
        next(error)
    }
}