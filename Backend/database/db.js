import mongoose from "mongoose";

export const connectDb = async() =>{
    try {
        await mongoose.connect(process.env.MONGO_URL,{
            dbName: "youtubeMernSocial",
        });

        console.log("connected to MongoDb");
        
    } catch (error) {
        console.log(error);
    }
}