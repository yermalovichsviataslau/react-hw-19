import { useEffect, useState } from "react";
import todosService from "../api/todosService";
import { Link } from "react-router";

function Todo() {
  const [data, setData] = useState([]);
  const [val, setValue] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [empty] = useState("нету данных нужно добавить");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    todosService
      .getTodos()
      .then((response) => {
        setData(response.data);
        setError(null);
      })
      .catch((err) => {
        setError(err.message || "Не удалось загрузить задачи");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const addTodo = async (e) => {
    e.preventDefault();
    const trimmed = val.trim();

    if (!trimmed || isSubmitting) return;

    try {
      const response = await todosService.createItem(trimmed);
      setData((prev) => [...prev, response.data]);
      setValue("");
    } catch (err) {
      setError(err.message || "Не удалось создать задачу");
    } finally {
      setIsSubmitting(false);
    }
  };

  const deleteItem = async (id) => {
    const response = await todosService.deleteItem(id);
    setData((prev) => prev.filter((item) => item.id !== id));
    alert(`удалили задачу по ${id} ответ ${response.status}`);
  };

  const editTask = (id, title) => {
    setEditId(id);
    setEditTitle(title);
    setIsModalOpen(true);
  };

  const saveTask = async () => {
    if (!editTitle.trim() || editId === null) return;
    const response = await todosService.updateItem(editId, editTitle);
    const updatedTitle = response?.data?.title ?? editTitle;

    setData((prev) =>
      prev.map((item) =>
        item.id === editId ? { ...item, title: updatedTitle } : item,
      ),
    );

    closeOpen();
  };

  const closeOpen = () => {
    setIsModalOpen(false);
    setEditId(null);
    setEditTitle("");
  };

  return (
    <>
      <h1>todo</h1>
      <form onSubmit={addTodo}>
        <label htmlFor="createItem">
          создать новую задачу:
          <input
            id="createItem"
            type="text"
            value={val}
            onChange={(e) => setValue(e.target.value)}
          />
        </label>
        <button type="submit" disabled={isSubmitting || !val.trim()}>
          {isSubmitting ? "Отправка..." : "add"}
        </button>
      </form>

      {loading && <p>Загрузка задач...</p>}
      {error && <p>Ошибка: {error}</p>}
      {!loading && !error && data.length === 0 && empty}

      {!loading &&
        !error &&
        data.map((item) => {
          return (
            <div key={item.id}>
              <p>{item.title}</p>
              <button onClick={() => editTask(item.id, item.title)}>
                edit task
              </button>
              <button onClick={() => deleteItem(item.id)}>delete task</button>
              <Link to={`/todo/${item.id}`}>info</Link>
            </div>
          );
        })}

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
                disabled={isSubmitting || !editTitle.trim()}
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
                {isSubmitting ? "Отправка..." : "сохранить"}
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
