import { useNavigate } from "react-router";
import todosApi from "../api/axiosInstance";

function Login({setAuth}) {
  const navigate = useNavigate()


  const handleClick = ()=>{
    todosApi.post("/auth/login", {
      email: "student@test.com",
      password: "123456",
    }).then(response => localStorage.setItem('token', response.data.access_token))
    setAuth(true)
    navigate('/todo')
  }

  return (
    <>
      <button onClick={handleClick}>Login</button>
    </>
  );
}

export default Login;
