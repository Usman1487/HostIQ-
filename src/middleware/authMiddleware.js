import userModel from '../models/userModel.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';


const authMiddleware = async (req, res, next) => {
    try {
        const token = req.cookies.token;

        if (!token) {
            return res.status(401).json({ message: "Not authorized." });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = await userModel.findById(decoded.id).select("-password");

        next();

    } catch (error) {
        console.log("Login Error:", error);
        res.status(500).json({ message: "Not authorized" });
    }
}


export default {
    authMiddleware,
}