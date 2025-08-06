import mongoose from "mongoose";


export default async function connection(){
    try {
    const db = await mongoose.connect('mongodb://127.0.0.1:27017/bloodbank');
    console.log('✅ connected to database');
    return db;
}
    catch (error) {
      console.error('Error connecting to DB:', error.message);
        
    }
}