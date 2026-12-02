import { useState } from "react";
import { Route, Routes } from "react-router";
import Home from "./components/Home";
import "./App.css";
import Login from "./components/Login";
import Todo from "./components/Todo";
import PrivateRoute from "./components/PrivateRoute";
import Info from "./components/Info";

function App() {
  const [auth, setAuth] = useState(false);

  return (
    <>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path='/login' element={<Login setAuth={setAuth}/>}/>
        <Route element={<PrivateRoute auth={auth} />}>
          <Route path="/todo" element={<Todo />} />
          <Route path="/todo/:id" element={<Info />}/>
          <Route path="*" element={<h1>404 not found</h1>}/>
        </Route>
      </Routes>
    </>
  );
}

export default App;
