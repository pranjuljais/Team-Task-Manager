import mongoose from "mongoose";

const memberSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    password: { type: String, required: true },
  },
  { timestamps: true }
);

const memberModel =
  mongoose.models.member || mongoose.model("member", memberSchema);

export default memberModel;
