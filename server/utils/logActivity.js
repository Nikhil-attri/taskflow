const Activity = require("../models/Activity");

const logActivity = async ({ user, action, entityType, entityId, project, metadata }) => {
  try {
    await Activity.create({
      user,
      action,
      entityType,
      entityId,
      project,
      metadata,
    });
  } catch (err) {
    console.error("Activity log failed:", err.message);
  }
};

module.exports = logActivity;
