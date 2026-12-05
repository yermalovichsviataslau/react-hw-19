import todosService from "../api/todosService";
import { Link } from "react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";

const fetchTodo = async () => {
  const response = await todosService.getTodos();
  return response.data;
};

function Todo() {
  const [value, setValue] = useState('')
  const [editId, setEditId] = useState()
  const [editTitle, setEditTitle] = useState()
  const [isModalOpen, setIsModalOpen] = useState(false)


  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["Todo"],
    queryFn: fetchTodo,
  });

  const queryClient = useQueryClient();

  const deleteMutation = useMutation({
    mutationFn: (id) => todosService.deleteItem(id),
    onSuccess: (response, id) => {
      queryClient.setQueryData(["Todo"], (prev = []) =>
        prev.filter((item) => item.id !== id),
      );
      alert(`удалили задачу по ${id} ответ ${response.status}`);
    },
  });

  const deleteTask = async (id) => {
    deleteMutation.mutate(id);
  };

  const addMutation = useMutation({
    mutationFn: (title) => todosService.createItem(title),
    onSuccess: (response) =>{
      queryClient.setQueryData(['Todo'], (prev = []) =>[...prev, response.data])
      setValue('')
    }

  })

  const addTodo = (e) =>{
    e.preventDefault();
    const trimmed = value.trim() 
    if(!trimmed || addMutation.isPending) return;

    addMutation.mutate(trimmed)
  }

  const updateMutation = useMutation({
    mutationFn: ({ id, title }) => todosService.updateItem(id, title),
    onSuccess: (response, { id, title }) => {
      const updatedTitle = response?.data?.title ?? title;

      queryClient.setQueryData(["Todo"], (prev = []) =>
        prev.map((item) =>
          item.id === id ? { ...item, title: updatedTitle } : item,
        ),
      );
      closeOpen();
    },
    onError: (err) => {
      alert(err.message || "Не удалось обновить задачу");
    },
  });

  const editTask = (id, title)=>{
    setEditId(id)
    setEditTitle(title)
    setIsModalOpen(true)
  }

  const saveTask = () => {
    const trimmed = editTitle.trim();
    if (!trimmed || editId === null || updateMutation.isPending) return;

    updateMutation.mutate({ id: editId, title: trimmed });
  };

  const closeOpen = () => {
    setIsModalOpen(false);
    setEditId(null);
    setEditTitle("");
  }
  


  if (isLoading) return <p>Загрузка...</p>;
  if (isError) return <p>{error.message}</p>;

  return (
    <>
      <h1>Todo</h1>

      <form onSubmit={addTodo}>
        <label htmlFor="createItem">
          создать новую задачу:
          <input
            id="createItem"
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
        </label>
        <button type="submit" disabled={addMutation.isPending || !value.trim()}>
          {addMutation.isPending ? "Отправка..." : "add"}
        </button>
      </form>

      {data.map((task) => (
        <p key={task.id}>
          <p>{task.title}</p>
          <button onClick={() => editTask(task.id, task.title)}>
            edit task
          </button>
          <button
            onClick={() => deleteTask(task.id)}
            disabled={deleteMutation.isPending}
          >
            delete task
          </button>
          <Link to={`/todo/${task.id}`}>info</Link>
        </p>
      ))}

      {isModalOpen && (
        <div
          onClick={closeOpen}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 50,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            padding: "16px",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              display: "flex",
              width: "100%",
              maxWidth: "448px",
              flexDirection: "column",
              gap: "16px",
              borderRadius: "12px",
              backgroundColor: "#ffffff",
              padding: "24px",
              color: "#111827",
              boxShadow:
                "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)",
            }}
          >
            <p
              style={{
                margin: 0,
                fontSize: "18px",
                lineHeight: "28px",
                fontWeight: 600,
              }}
            >
              Окно редактирования
            </p>

            <label
              htmlFor="edit"
              style={{
                display: "block",
                width: "100%",
              }}
            >
              <input
                id="edit"
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                style={{
                  width: "100%",
                  boxSizing: "border-box",
                  borderRadius: "8px",
                  border: "1px solid #d1d5db",
                  padding: "8px 12px",
                  fontSize: "14px",
                  lineHeight: "20px",
                  outline: "none",
                }}
              />
            </label>

            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: "8px",
              }}
            >
              <button
                type="button"
                onClick={saveTask}
                disabled={updateMutation.isPending || !editTitle.trim()}
                style={{
                  borderRadius: "8px",
                  border: "none",
                  padding: "8px 16px",
                  fontSize: "14px",
                  lineHeight: "20px",
                  cursor: "pointer",
                  backgroundColor: "#2563eb",
                  color: "#ffffff",
                }}
              >
                {updateMutation.isPending ? "Отправка..." : "сохранить"}
              </button>

              <button
                type="button"
                onClick={closeOpen}
                style={{
                  borderRadius: "8px",
                  border: "none",
                  padding: "8px 16px",
                  fontSize: "14px",
                  lineHeight: "20px",
                  cursor: "pointer",
                  backgroundColor: "#e5e7eb",
                  color: "#374151",
                }}
              >
                закрыть
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Todo;
