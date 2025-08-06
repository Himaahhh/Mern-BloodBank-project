import mongoose from "mongoose";

const sampleSchema = new mongoose.Schema({
    name: { type: String, required: true },
    age: { type: Number, required: true },
    phone: { type: String, required: true }, 
    gender: { type: String, required: true },
    bloodgroup: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
  
});

export default mongoose.models.bloodbank || mongoose.model('bloodbank', sampleSchema);