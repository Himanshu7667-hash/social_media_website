import TryCatch from "../utils/Trycatch.js";
import { User } from "../models/usermodel.js";
import getDataUrl from "../utils/urlGenerator.js";
import cloudinary from "cloudinary";
import bcrypt from "bcrypt";

export const myProfile = TryCatch(async(req,res)=>{
    const user = await User.findById(req.user._id);

    res.json(user);
});

export const userprofile = TryCatch(async(req,res)=>{
    const user = await User.findById(req.user._id).select("-password");
    if(!user)
        return res.status(404).json({
       message: "No user with id",
        });
    res.json(user);
});

export const followandunfollowUser = TryCatch(async(req,res)=>{
    const user = await User.findById(req.params.id)
    const loggeduser = await User.findById(req.user._id);

    if(!user)
        return res.status(404).json({
    });

    if(user._id.toString()=== loggedInUser._id.toString)
        return res.status(400).json({
      message: "you can't follow yourself",
        })
});

if(User.followers.includes(loggedInUser._id)) {
    const indexFollowing = loggedInUser.followings.indexOf(User._id);
    const indexFollower = Userser.followers.indexOf(loggedInUser._id);
    loggedInUser.followings.splice(indexFollowing,1);
    User.followers.splice(indexFollower,1);
    await loggedInUser.save();
    await User.save();
    res.json({
        message: "User unfollowed",
    });
}