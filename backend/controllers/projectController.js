import projectModel from "../models/projectModel.js";
import memberModel from "../models/memberModel.js";

// CREATE PROJECT
const newProject = async (req, res) => {
  try {
    const { title, description, deadline, members } = req.body;

    if (!title || !description || !deadline) {
      return res.status(400).json({
        success: false,
        message: "Missing details",
      });
    }

    let assignedMembers = [];

    if (members && members.length > 0) {
      const validMembers = await memberModel.find({
        _id: { $in: members },
      });

      if (validMembers.length !== members.length) {
        return res.status(404).json({
          success: false,
          message: "One or more members not found",
        });
      }

      assignedMembers = members;
    }

    const project = await projectModel.create({
      title,
      description,
      deadline,
      members: assignedMembers,
    });

    return res.status(201).json({
      success: true,
      message: "Project created successfully",
      project,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET PROJECT DETAILS
const projectDetails = async (req, res) => {
  try {
    const { id } = req.params;

    const project = await projectModel
      .findById(req.params.id)
      .populate("members", "name email") // members section
      .populate("tasks.assignedTo", "name email"); // 🔥 THIS IS THE FIX

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project does not exist",
      });
    }

    return res.status(200).json({
      success: true,
      project,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// EDIT PROJECT
const editProject = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, deadline, members } = req.body;

    if (!title || !description || !deadline) {
      return res.status(400).json({
        success: false,
        message: "Missing details",
      });
    }

    let assignedMembers = [];

    if (members && members.length > 0) {
      const validMembers = await memberModel.find({
        _id: { $in: members },
      });

      if (validMembers.length !== members.length) {
        return res.status(404).json({
          success: false,
          message: "One or more members not found",
        });
      }

      assignedMembers = members;
    }

    const updatedProject = await projectModel.findByIdAndUpdate(
      id,
      {
        title,
        description,
        deadline,
        members: assignedMembers,
      },
      { new: true },
    );

    if (!updatedProject) {
      return res.status(404).json({
        success: false,
        message: "Project does not exist",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Project updated successfully",
      project: updatedProject,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// DELETE PROJECT
const deleteProject = async (req, res) => {
  try {
    const { id } = req.params;

    const project = await projectModel.findByIdAndDelete(id);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project does not exist",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Project deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// PROJECT LIST
const projectList = async (req, res) => {
  try {
    console.log("UserId:", req.userId); // 🔥 debug
    console.log("isAdmin:", req.isAdmin); // 🔥 debug

    let projects;

    if (req.isAdmin) {
      // ✅ Admin → all projects
      projects = await projectModel.find();
    } else {
      // 👤 Member → only assigned projects

      projects = await projectModel.find({
        members: req.userId, // ✅ works with array of ObjectIds
      });
    }

    res.json({
      success: true,
      projects,
    });
  } catch (error) {
    console.log("Project Route Error:", error); // 🔥 VERY IMPORTANT
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const assignTask = async (req, res) => {
  try {
    const { projectId } = req.params;
    const { title, assignedTo, dueDate } = req.body;

    if (!title || !assignedTo) {
      return res.status(400).json({
        success: false,
        message: "Task title and assigned member required",
      });
    }

    const project = await projectModel.findById(projectId);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    // Ensure member belongs to project
    const isMemberAssigned = project.members.some(
      (id) => id.toString() === assignedTo,
    );

    if (!isMemberAssigned) {
      return res.status(400).json({
        success: false,
        message: "Member is not assigned to this project",
      });
    }

    project.tasks.push({
      title,
      assignedTo,
      dueDate,
    });

    await project.save();

    return res.status(201).json({
      success: true,
      message: "Task assigned successfully",
      project,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const updateTaskStatus = async (req, res) => {
  const { projectId, taskId } = req.params;
  const { status } = req.body;

  const project = await projectModel.findById(projectId);

  const task = project.tasks.id(taskId);

  task.status = status;

  await project.save();

  res.json({
    success: true,
    message: "Task updated",
  });
};

export {
  newProject,
  projectDetails,
  editProject,
  deleteProject,
  projectList,
  assignTask,
  updateTaskStatus,
};
