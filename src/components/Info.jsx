import { useEffect, useState } from "react";
import todosService from "../api/todosService";
import { useParams } from "react-router";

function Info() {
  const { id } = useParams();
  const [info, setInfo] = useState();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    todosService.getItemById(id).then((response) => {
      setInfo(response.data);
    }).catch((err) => {
      setError(err.message || "Не удалось загрузить информацию");
    })
    .finally(() => {
      setLoading(false);
    });
  }, [id]);

  return (
    <>
      <h1>info</h1>

      {loading && <p>Загрузка задач...</p>}
      {error && <p>Ошибка: {error}</p>}

      {!loading && !error && (
        <div>
          <p>id: {info.id}</p>
          <p>description: {info.description || "нету нечего"}</p>
          <p>createdAt: {info.createdAt}</p>
        </div>
      )}
    </>
  );
}

export default Info;
