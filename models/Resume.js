import mongoose from "mongoose";

const resumeSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },

    title: String,
    template: String,
    content: String,
    data: Object,
  },
  { timestamps: true }
);

export default mongoose.model("Resume", resumeSchema);

