import express from "express";
import authAdmin from "../middleware/authAdmin.js";
import {
  newProject,
  projectDetails,
  editProject,
  deleteProject,
  projectList,
  assignTask,
} from "../controllers/projectController.js";
import projectModel from "../models/projectModel.js";
const projectRoute = express.Router();

projectRoute.get("/", authAdmin, projectList);
projectRoute.post("/", authAdmin, newProject);
projectRoute.get("/:id", authAdmin, projectDetails);
projectRoute.put("/:id", authAdmin, editProject);
projectRoute.delete("/:id", authAdmin, deleteProject);
projectRoute.post("/:projectId/task", authAdmin, assignTask);
projectRoute.put("/task/:taskId/complete", authAdmin, async (req, res) => {
  try {
    const project = await projectModel.findOne({
      "tasks._id": req.params.taskId,
    });

    if (!project) {
      return res.json({
        success: false,
        message: "Task not found",
      });
    }

    const task = project.tasks.id(req.params.taskId);

    if (!task) {
      return res.json({
        success: false,
        message: "Task not found",
      });
    }

    task.status = "Completed";

    await project.save();

    res.json({
      success: true,
      message: "Task updated successfully",
    });
  } catch (error) {
    console.log(error);
    res.json({
      success: false,
      message: error.message,
    });
  }
});
export default projectRoute;
