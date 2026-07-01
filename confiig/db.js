import mongoose from "mongoose";

export const connectDB = async () => {
    await mongoose.connect('mongodb+srv://divyanshi7459_db_user:7459095393@cluster0.8h2fzvh.mongodb.net/food-del').then(()=>console.log("DB connected"))
}