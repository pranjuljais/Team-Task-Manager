import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "member",
      required: true,
    },
    status: {
      type: String,
      enum: ["Pending", "In Progress", "Completed"],
      default: "Pending",
    },
    dueDate: { type: Date },
  },
  { _id: true, timestamps: true }
);

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },

    members: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "member",
      },
    ],

    deadline: { type: Date, required: true },

    tasks: [taskSchema],
  },
  { timestamps: true }
);

const projectModel =
  mongoose.models.project || mongoose.model("project", projectSchema);

export default projectModel;