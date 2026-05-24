const Task = require("../models/Task");
const Project = require("../models/Project");
const logActivity = require("../utils/logActivity");

const populateTask = (query) =>
  query
    .populate("assignedTo", "name email")
    .populate("createdBy", "name email")
    .populate("comments.user", "name email");

const getTasks = async (req, res) => {
  try {
    const filter = {};
    if (req.query.projectId) filter.project = req.query.projectId;
    if (req.query.status) filter.status = req.query.status;
    if (req.query.priority) filter.priority = req.query.priority;
    if (req.query.assignedTo) filter.assignedTo = req.query.assignedTo;

    const tasks = await populateTask(
      Task.find(filter).sort({ order: 1, createdAt: -1 })
    );
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getMyTasks = async (req, res) => {
  try {
    const tasks = await populateTask(
      Task.find({ assignedTo: req.user._id }).sort({ deadline: 1 })
    );
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const createTask = async (req, res) => {
  try {
    const project = await Project.findById(req.body.project);
    if (!project) return res.status(404).json({ message: "Project not found" });

    const count = await Task.countDocuments({ project: project._id });

    const task = await Task.create({
      title: req.body.title,
      description: req.body.description || "",
      status: req.body.status || "todo",
      priority: req.body.priority || "medium",
      assignedTo: req.body.assignedTo || null,
      project: project._id,
      createdBy: req.user._id,
      deadline: req.body.deadline,
      order: count,
      sprint: req.body.sprint || "",
    });

    const populated = await populateTask(Task.findById(task._id));

    await logActivity({
      user: req.user._id,
      action: `created task "${task.title}"`,
      entityType: "task",
      entityId: task._id,
      project: project._id,
    });

    res.status(201).json(populated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const updateTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });

    const oldStatus = task.status;

    task.title = req.body.title ?? task.title;
    task.description = req.body.description ?? task.description;
    task.status = req.body.status ?? task.status;
    task.priority = req.body.priority ?? task.priority;
    task.assignedTo = req.body.assignedTo !== undefined ? req.body.assignedTo : task.assignedTo;
    task.deadline = req.body.deadline ?? task.deadline;
    task.order = req.body.order ?? task.order;
    task.sprint = req.body.sprint ?? task.sprint;

    await task.save();
    const populated = await populateTask(Task.findById(task._id));

    if (req.body.status && req.body.status !== oldStatus) {
      await logActivity({
        user: req.user._id,
        action: `moved "${task.title}" to ${req.body.status.replace("_", " ")}`,
        entityType: "task",
        entityId: task._id,
        project: task.project,
      });
    }

    res.json(populated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const updateTaskStatus = async (req, res) => {
  try {
    const { status, order } = req.body;
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });

    const oldStatus = task.status;
    task.status = status || task.status;
    if (order !== undefined) task.order = order;

    await task.save();
    const populated = await populateTask(Task.findById(task._id));

    if (status !== oldStatus) {
      await logActivity({
        user: req.user._id,
        action: `moved "${task.title}" to ${status.replace("_", " ")}`,
        entityType: "task",
        entityId: task._id,
        project: task.project,
      });
    }

    res.json(populated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const addComment = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });

    task.comments.push({ user: req.user._id, message: req.body.message });
    await task.save();

    const populated = await populateTask(Task.findById(task._id));
    res.json(populated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });

    await task.deleteOne();
    res.json({ message: "Task removed" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  getTasks,
  getMyTasks,
  createTask,
  updateTask,
  updateTaskStatus,
  addComment,
  deleteTask,
};
