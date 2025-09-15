import mongoose from "mongoose";

export const connectDB = async()=>{
    await mongoose.connect('mongodb+srv://chaitanyakarmore179_db_user:ashvini123@cluster0.6jtcqwx.mongodb.net/food-del').then(()=>console.log("DB connected"));
}