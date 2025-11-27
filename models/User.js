import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },

  name: String,
  headline: String,
  bio: String,
  education: String,
  photo: String,
});

export default mongoose.model("User", userSchema);

