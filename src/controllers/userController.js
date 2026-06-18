import userModel from '../models/userModel.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';


const registerUser = async (req, res) => {

    try {
        const { name, email, password, role, avatar } = req.body;

        const emailexsist = await userModel.findOne({ email });

        if (emailexsist) {
            return res.status(400).json({
                message: "User already exsists"
            })
        }

        const hashPassword = await bcrypt.hash(password, 10);

        const safeRole = (role === "host") ? "host" : "guest";

        const user = await userModel.create({
            name,
            email,
            password: hashPassword,
            role: safeRole,
        })

        const token = jwt.sign({
            id: user._id,
        }, process.env.JWT_SECRET)

        res.cookie("token", token)

        res.status(201).json({
            message: "User registered successfully",
            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                avatar: user.avatar,
            }
        });
    }
    catch (error) {
        console.log("Login Error:", error);
        res.status(500).json({ message: "Server error during login" });
    }
}


const loginUser = async (req, res) => {
    try {
        const { email, password, role } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Missing Credintials"
            })
        }

        const user = await userModel.findOne({
            email
        })

        if (!user) {
            return res.status(400).json({
                message: "Invalid Credintials"
            })
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
            return res.status(400).json({
                message: "Invalid Credientials"
            })
        }

        const token = jwt.sign({
            id: user._id,
        }, process.env.JWT_SECRET)

        res.cookie("token", token)


        res.status(200).json({
            message: "User logged in successully",
            user: {
                _id: user._id,
                email: user.email,
                name: user.name,
                role: user.role,
                avatar: user.avatar,
            }
        })
    }
    catch (error) {
        console.log("Login Error:", error);
        res.status(500).json({ message: "Server error during login" });
    }

}



export default {
    registerUser,
    loginUser,
}