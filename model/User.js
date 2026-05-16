import mongoose from "mongoose";

const User = new mongoose.Schema({
    username: { type: String, unique: true, required: true },
    password: { type: String, required: true },
    roles:    { type: [String], default: ["USER"], enum: ["USER", "ADMIN"] }
})

export default mongoose.model("User", User)
