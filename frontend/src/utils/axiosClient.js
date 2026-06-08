// import axios from "axios";

// export const axiosClient = axios.create({
//   baseURL: "http://127.0.0.1:8000/api/v1",
//   headers: {
//     "Content-Type": "application/json",
//   },
// });

import axios from "axios";

export const axiosClient = axios.create({
  baseURL: "https://farm-task-management.onrender.com/api/v1",
  headers: {
    "Content-Type": "application/json",
  },
});