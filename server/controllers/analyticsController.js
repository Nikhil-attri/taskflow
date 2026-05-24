const Task = require("../models/Task");
const Project = require("../models/Project");
const Activity = require("../models/Activity");
const User = require("../models/User");

const getDashboardStats = async (req, res) => {
  try {
    const projectFilter =
      req.user.role === "admin"
        ? {}
        : { $or: [{ members: req.user._id }, { createdBy: req.user._id }] };

    const projects = await Project.find(projectFilter);
    const projectIds = projects.map((p) => p._id);

    const tasks = await Task.find({ project: { $in: projectIds } });
    const myTasks = await Task.find({ assignedTo: req.user._id });

    const now = new Date();
    const overdue = tasks.filter(
      (t) => t.deadline && t.deadline < now && t.status !== "done"
    );

    const statusBreakdown = {
      todo: tasks.filter((t) => t.status === "todo").length,
      in_progress: tasks.filter((t) => t.status === "in_progress").length,
      review: tasks.filter((t) => t.status === "review").length,
      done: tasks.filter((t) => t.status === "done").length,
    };

    const weeklyData = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dayStart = new Date(date.setHours(0, 0, 0, 0));
      const dayEnd = new Date(date.setHours(23, 59, 59, 999));

      const completed = tasks.filter(
        (t) =>
          t.status === "done" &&
          t.updatedAt >= dayStart &&
          t.updatedAt <= dayEnd
      ).length;

      weeklyData.push({
        day: dayStart.toLocaleDateString("en-US", { weekday: "short" }),
        completed,
        created: tasks.filter(
          (t) => t.createdAt >= dayStart && t.createdAt <= dayEnd
        ).length,
      });
    }

    const priorityBreakdown = {
      high: tasks.filter((t) => t.priority === "high").length,
      medium: tasks.filter((t) => t.priority === "medium").length,
      low: tasks.filter((t) => t.priority === "low").length,
    };

    const activities = await Activity.find({ project: { $in: projectIds } })
      .populate("user", "name email")
      .sort({ createdAt: -1 })
      .limit(10);

    const upcoming = await Task.find({
      project: { $in: projectIds },
      status: { $ne: "done" },
      deadline: { $exists: true, $ne: null },
    })
      .populate("assignedTo", "name")
      .populate("project", "title key")
      .sort({ deadline: 1 })
      .limit(5);

    const users = await User.find().select("name email");
    const workload = await Promise.all(
      users.map(async (u) => {
        const count = await Task.countDocuments({
          assignedTo: u._id,
          status: { $ne: "done" },
          project: { $in: projectIds },
        });
        return { name: u.name, tasks: count };
      })
    );

    res.json({
      stats: {
        totalProjects: projects.length,
        totalTasks: tasks.length,
        completedTasks: statusBreakdown.done,
        pendingTasks: tasks.length - statusBreakdown.done,
        overdueTasks: overdue.length,
        myTasks: myTasks.length,
      },
      statusBreakdown,
      priorityBreakdown,
      weeklyData,
      activities,
      upcoming,
      workload: workload.filter((w) => w.tasks > 0),
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getDashboardStats };
