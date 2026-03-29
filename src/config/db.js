import mongoose from "mongoose";
import config from "./dotend.config.js";

async function connectDB (){
    mongoose.connect(config.MONGO_URI)
    console.log("Database is connected")
}

export default connectDB