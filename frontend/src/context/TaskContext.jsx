import { createContext, useContext, useEffect, useState } from "react";
import { axiosClient } from "../utils/axiosClient";

export const TaskContext = createContext();

export const useTaskContext = () => useContext(TaskContext);

const TaskContextProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchAllTask = async () => {
    try {
      const response = await axiosClient.get("/getall");
      setTasks(response.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const addTask = async (taskData) => {
    try {
      const response = await axiosClient.post("/create", taskData);

      setTasks((prev) => [...prev, response.data]);
    } catch (error) {
      console.log(error);
    }
  };

  const updateTask = async (id, updatedTask) => {
  try {
    const response = await axiosClient.put(
      `/update/${id}`,
      updatedTask
    );

    setTasks((prev) =>
      prev.map((task) =>
        task._id === id ? response.data : task
      )
    );
  } catch (error) {
    console.log(error);
  }
};

  const deleteTask = async (id) => {
    try {
      await axiosClient.delete(`/delete/${id}`);

      setTasks((prev) =>
        prev.filter((task) => task._id !== id)
      );
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchAllTask();
  }, []);

  return (
    <TaskContext.Provider
      value={{
        tasks,
        loading,
        addTask,
        deleteTask,
        updateTask,
        fetchAllTask,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export default TaskContextProvider;