import { Link, Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <>
      <header>
        <h1>Routing en React</h1>

        <nav>
          <Link to="/">Home</Link>
          <Link to="about">About</Link>
          <Link to="contact">Contact</Link>
          <Link to="search">Búsqueda</Link>
          <Link to="login">Login</Link>
        </nav>
      </header>

      <nav>
        <Link to="users/1">Usuario 1</Link>
        <Link to="users/2">Usuario 2</Link>
        <Link to="users/3">Usuario 3</Link>
      </nav>

      <Outlet />
    </>
  );
}
