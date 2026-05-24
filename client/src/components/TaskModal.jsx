import { useState } from "react";
import API from "../api/axios";
import Modal from "./Modal";
import { STATUS_LABELS, getPriorityStyle, formatDate } from "../utils/constants";

export default function TaskModal({ task, project, users, isOpen, onClose, onUpdate }) {
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);

  if (!task) return null;

  const handleComment = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    setLoading(true);
    try {
      const { data } = await API.post(`/tasks/${task._id}/comments`, { message: comment });
      onUpdate(data);
      setComment("");
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm("Delete this task?")) return;
    await API.delete(`/tasks/${task._id}`);
    onClose();
    onUpdate(null);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={task.title} wide>
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <span className="text-xs font-mono bg-slate-800 px-2 py-1 rounded">
            {project?.key}-{task._id?.slice(-4).toUpperCase()}
          </span>
          <span className={`text-xs px-2 py-1 rounded border ${getPriorityStyle(task.priority)}`}>
            {task.priority}
          </span>
          <span className="text-xs px-2 py-1 rounded bg-slate-800 text-slate-300">
            {STATUS_LABELS[task.status]}
          </span>
        </div>

        {task.description && (
          <div>
            <h4 className="text-sm text-slate-400 mb-1">Description</h4>
            <p className="text-sm">{task.description}</p>
          </div>
        )}

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-slate-400">Assignee</p>
            <p>{task.assignedTo?.name || "Unassigned"}</p>
          </div>
          <div>
            <p className="text-slate-400">Deadline</p>
            <p>{formatDate(task.deadline)}</p>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-medium mb-3">Comments ({task.comments?.length || 0})</h4>
          <div className="space-y-2 mb-3 max-h-40 overflow-y-auto">
            {(task.comments || []).map((c) => (
              <div key={c._id} className="bg-slate-800/50 rounded-lg p-3 text-sm">
                <p className="font-medium text-blue-400 text-xs mb-1">{c.user?.name}</p>
                <p>{c.message}</p>
              </div>
            ))}
          </div>
          <form onSubmit={handleComment} className="flex gap-2">
            <input
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Add a comment..."
              className="flex-1 px-3 py-2 bg-slate-800 border border-slate-600 rounded-lg text-sm focus:outline-none focus:border-blue-500"
            />
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-[#0052CC] rounded-lg text-sm disabled:opacity-50"
            >
              Post
            </button>
          </form>
        </div>

        <button
          onClick={handleDelete}
          className="text-red-400 text-sm hover:underline"
        >
          Delete task
        </button>
      </div>
    </Modal>
  );
}
