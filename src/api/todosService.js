import todosApi from "./axiosInstance";

const todosService = {
  getTodos: async function () {
    try {
      const response = await todosApi.get("/todos");
      return response.data;
    } catch (error) {
      console.error(error);
    }
  },
  getItemById: async function (id) {
    try {
      const response = await todosApi.get(`/todos/${id}`);
      return response;
    } catch (error) {
      console.error(error);
    }
  },
  createItem: async function (title) {
    try {
      const response = await todosApi.post("/todos", {
        title: title,
      });
      return response;
    } catch (error) {
      console.error("Ошибка при создании задачи:", error);
    }
  },
  updateItem: async function (id, title) {
    try {
      const response = await todosApi.patch(`/todos/${id}`, {
        title: title,
      });
      return response;
    } catch (error) {
      console.error(error);
    }
  },
  deleteItem: async function (id) {
    try {
      const response = await todosApi.delete(`/todos/${id}`);
      console.log(response);
      return response;
    } catch (error) {
      console.error(error);
    }
  },
};

export default todosService;
