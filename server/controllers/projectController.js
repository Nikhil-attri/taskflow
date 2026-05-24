const Project = require("../models/Project");
const Task = require("../models/Task");
const logActivity = require("../utils/logActivity");

const generateKey = (title) => {
  const base = title
    .replace(/[^a-zA-Z0-9]/g, "")
    .substring(0, 4)
    .toUpperCase();
  return `${base || "PRJ"}${Math.floor(100 + Math.random() * 900)}`;
};

const getProjects = async (req, res) => {
  try {
    const filter =
      req.user.role === "admin"
        ? {}
        : { $or: [{ members: req.user._id }, { createdBy: req.user._id }] };

    const projects = await Project.find(filter)
      .populate("createdBy", "name email")
      .populate("members", "name email role")
      .sort({ updatedAt: -1 });

    const withStats = await Promise.all(
      projects.map(async (p) => {
        const tasks = await Task.find({ project: p._id });
        const total = tasks.length;
        const completed = tasks.filter((t) => t.status === "done").length;
        return {
          ...p.toObject(),
          taskCount: total,
          completedCount: completed,
          progress: total ? Math.round((completed / total) * 100) : 0,
        };
      })
    );

    res.json(withStats);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getProjectById = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id)
      .populate("createdBy", "name email")
      .populate("members", "name email role");

    if (!project) return res.status(404).json({ message: "Project not found" });

    const tasks = await Task.find({ project: project._id })
      .populate("assignedTo", "name email")
      .populate("createdBy", "name email")
      .sort({ order: 1, createdAt: -1 });

    const total = tasks.length;
    const completed = tasks.filter((t) => t.status === "done").length;

    res.json({
      ...project.toObject(),
      tasks,
      taskCount: total,
      completedCount: completed,
      progress: total ? Math.round((completed / total) * 100) : 0,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const createProject = async (req, res) => {
  try {
    const { title, description, deadline, priority, members } = req.body;

    let key = generateKey(title);
    let exists = await Project.findOne({ key });
    while (exists) {
      key = generateKey(title);
      exists = await Project.findOne({ key });
    }

    const project = await Project.create({
      title,
      description,
      key,
      deadline,
      priority,
      members: members || [req.user._id],
      createdBy: req.user._id,
    });

    const populated = await Project.findById(project._id)
      .populate("createdBy", "name email")
      .populate("members", "name email role");

    await logActivity({
      user: req.user._id,
      action: `created project "${title}"`,
      entityType: "project",
      entityId: project._id,
      project: project._id,
    });

    res.status(201).json(populated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const updateProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: "Project not found" });

    project.title = req.body.title ?? project.title;
    project.description = req.body.description ?? project.description;
    project.deadline = req.body.deadline ?? project.deadline;
    project.priority = req.body.priority ?? project.priority;
    project.status = req.body.status ?? project.status;
    if (req.body.members) project.members = req.body.members;

    const updated = await project.save();
    const populated = await Project.findById(updated._id)
      .populate("createdBy", "name email")
      .populate("members", "name email role");

    res.json(populated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const deleteProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: "Project not found" });

    await Task.deleteMany({ project: project._id });
    await project.deleteOne();

    res.json({ message: "Project removed" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  getProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
};
