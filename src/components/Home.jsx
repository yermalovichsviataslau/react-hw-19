import { Link } from "react-router";

function Home() {
  return (
    <>
      <h1>home </h1>
      <Link to="/login">Login</Link>
    </>
  );
}

export default Home;
