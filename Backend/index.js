import express from "express";
import dotenv from "dotenv";
import { connectDb } from "./database/db.js";
import cloudinary from "cloudinary";
import userRoutes from './routes/userRoute.js';
import authRoutes from './routes/authRoutes.js';
import postRoutes from './routes/postRoutes.js';
import cookieParser from "cookie-parser";

dotenv.config();

cloudinary.v2.config({
    cloud_name: process.env.cloudinary_Cloud_name,
    api_key: process.env.cloudinary_Api,
    api_secret: process.env.cloudinary_Secret,
});

const app = express();

app.use(express.json());
app.use(cookieParser());

const port = process.env.PORT;

app.get("/",(req,res)=>{
    res.send("Server working");
});

//importing routes


//using routes
app.use("/api/user",userRoutes);
app.use("/api/auth",authRoutes);
app.use("/api/post",postRoutes);
 

app.listen(port, ()=>{
    console.log(`server is running on https://localhost:${port}`);
    connectDb();
});

