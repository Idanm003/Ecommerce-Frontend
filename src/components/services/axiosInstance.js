import axios from "axios";

const axiosConfig = {
  baseURL: "/",
  withCredentials: true,
};

export const axiosInstance = axios.create(axiosConfig);
