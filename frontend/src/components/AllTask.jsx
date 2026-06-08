import React from "react";
import AddTask from "./AddTask";
import Task from "./Task";

const AllTask = () => {
  return (
    <div className="max-w-5xl mx-auto p-5">
      <h1 className="text-4xl font-bold text-center mb-8">
        Task Manager
      </h1>

      <AddTask />

      <Task />
    </div>
  );
};

export default AllTask;