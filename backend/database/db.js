import mongoose from "mongoose";
const connectDB = async() => {
    try {
        await mongoose.connect(`${process.env.MONGODB_URI} / Ekart`);
        console.log("Mogoose DB conncection successful");   
        
    } catch (error) {
        console.log("Mogoose DB conncection failed:", error);
        
        
    }
}

export default connectDB;