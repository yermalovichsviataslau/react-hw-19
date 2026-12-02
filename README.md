# ответы 
# [API]: (https://todo-redev.onrender.com/docs#/)

# как устроен Axios instance
  надо его создать и настроить сначала перехват до отправки, зпрос в сеть, перехват после ответа 

# зачем нужны interceptors;
он нужен для перехватки запроса при отправке и при получения до получения данных там можно над ниме колдовать 

# примеры GET, POST, PUT и DELETE запросов из проекта.
getTodos: async function () {
    try {
      const response = await todosApi.get("/todos");
      return response.data;
    } catch (error) {
      console.error(error);
    }
  }

  createItem: async function (title) {
    try {
      const response = await todosApi.post("/todos", {
        title: title,
      });
      return response;
    } catch (error) {
      console.error("Ошибка при создании задачи:", error);
    }
  }

  updateItem: async function (id, title) {
    try {
      const response = await todosApi.patch(`/todos/${id}`, {
        title: title,
      });
      return response;
    } catch (error) {
      console.error(error);
    }
  }

  deleteItem: async function (id) {
    try {
      const response = await todosApi.delete(`/todos/${id}`);
      console.log(response);
      return response;
    } catch (error) {
      console.error(error);
    }
  }