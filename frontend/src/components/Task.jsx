import React, { useState } from "react";
import { useTaskContext } from "../context/TaskContext";

const Task = () => {
  const { tasks, loading, deleteTask, updateTask } =
    useTaskContext();

  const [editingTask, setEditingTask] = useState(null);
  const [title, setTitle] = useState("");
  const [des, setDes] = useState("");

  const handleEdit = (task) => {
    setEditingTask(task);
    setTitle(task.title);
    setDes(task.des);
  };

  const handleUpdate = async () => {
    await updateTask(editingTask._id, {
      title,
      des,
    });

    setEditingTask(null);
  };

  if (loading) {
    return <div className="text-center py-10">Loading...</div>;
  }

  return (
    <div>
      <div className="bg-indigo-100 p-4 rounded-lg mb-5">
        <h2 className="text-xl font-bold">
          Total Tasks: {tasks.length}
        </h2>
      </div>

      <div className="grid gap-4">
        {tasks.map((task) => (
          <div
            key={task._id}
            className="bg-white border rounded-xl p-5 shadow"
          >
            <div className="flex justify-between">
              <div>
                <h3 className="text-xl font-bold">
                  {task.title}
                </h3>

                <p className="text-gray-600 mt-2">
                  {task.des}
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(task)}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
                >
                  Update
                </button>

                <button
                  onClick={() => deleteTask(task._id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {editingTask && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center">
          <div className="bg-white p-6 rounded-xl w-[400px]">
            <h2 className="text-2xl font-bold mb-4">
              Update Task
            </h2>

            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border p-3 rounded mb-3"
            />

            <textarea
              value={des}
              onChange={(e) => setDes(e.target.value)}
              className="w-full border p-3 rounded mb-3"
              rows="4"
            />

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setEditingTask(null)}
                className="bg-gray-500 text-white px-4 py-2 rounded"
              >
                Cancel
              </button>

              <button
                onClick={handleUpdate}
                className="bg-green-500 text-white px-4 py-2 rounded"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Task;