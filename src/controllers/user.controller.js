import { User } from "../models/User.js";

//create a new user
export const createUser = async (req, res) => {
    try {
        const { name, email, phoneNumber } = req.body;

        //basic validation
        if(!name || !email || !phoneNumber){
            return res.status(400).json({
                success: false,
                message: "Incomplete Credentials"
            })
        }

        //check if user exists before 
        const exisitingUser = await User.find({ email: email.toLowerCase() });

        if(exisitingUser) {
            return res.status(404).json({
                success: false,
                message: "User exisits already"
            })
        }

        const user = await User.create({
            name,
            email,
            phoneNumber,
        })

        return res.status(201).json({
            success: true,
            message: "User successfully created!"
        })

    } catch (error) {
        next(error);
    }
}