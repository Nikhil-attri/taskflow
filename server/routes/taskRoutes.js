const express = require("express");
const {
  getTasks,
  getMyTasks,
  createTask,
  updateTask,
  updateTaskStatus,
  addComment,
  deleteTask,
} = require("../controllers/taskController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect);

router.get("/my", getMyTasks);
router.route("/").get(getTasks).post(createTask);
router.route("/:id").put(updateTask).delete(deleteTask);
router.patch("/:id/status", updateTaskStatus);
router.post("/:id/comments", addComment);

module.exports = router;
