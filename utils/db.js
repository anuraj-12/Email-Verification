import mongoose from "mongoose";

export const userDB = async () =>{
  try {
    await mongoose.connect(process.env.MONGO_URL)
     console.log("Database connection successful")
  } catch (error) {
    console.log("Error from backend :", error )
  }
}