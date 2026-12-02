import axios from "axios";

const todosApi = axios.create({
  baseURL: "https://todo-redev.onrender.com/api",
  timeout: 10000,
});

todosApi.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, error => {
  return Promise.reject(error);
});

todosApi.interceptors.response.use(response => {
  return response;
}, error => {
  if (error.response.status === 401) {
    window.location = '/home';
  }
  return Promise.reject(error);
});

export default todosApi;
