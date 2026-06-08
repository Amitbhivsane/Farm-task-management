import React, { useState } from "react";
import { useTaskContext } from "../context/TaskContext";

const AddTask = () => {
  const { addTask } = useTaskContext();

  const [formData, setFormData] = useState({
    title: "",
    des: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title || !formData.des) {
      alert("Please fill all fields");
      return;
    }

    await addTask(formData);

    setFormData({
      title: "",
      des: "",
    });
  };

  return (
    <div className="bg-white shadow-lg rounded-xl p-6 mb-8">
      <h2 className="text-2xl font-bold mb-4">
        Add New Task
      </h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Task Title"
          value={formData.title}
          onChange={handleChange}
          className="w-full border p-3 rounded mb-3"
        />

        <textarea
          name="des"
          placeholder="Task Description"
          value={formData.des}
          onChange={handleChange}
          className="w-full border p-3 rounded mb-3"
          rows="4"
        />

        <button
          type="submit"
          className="bg-green-500 hover:bg-green-600 text-white px-5 py-3 rounded"
        >
          Add Task
        </button>
      </form>
    </div>
  );
};

export default AddTask;