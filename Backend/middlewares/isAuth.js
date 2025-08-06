import jwt from "jsonwebtoken";
import { User } from "../models/usermodel.js";

export const isAuth = async(req,res,next)=>{
    try {
        const token = req.cookie.token;

        if(!token) return res.status(403).json({message:"Unauthorized"});

            const decodeData = jwt.verify(token, process.env.JWT_SEC);

            if(!decodeData) return res.status(400).json({
                message:"Token Expired",
            });

            req.User = await User.findById(decodeData.id);

            next();
    } catch (error) {
        res.status(500).json({
            message:"please Login"
        })
    }
}