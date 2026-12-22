import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../AuthContext";

export function Layout() {
  const { estaAutenticado, logout } = useAuth();

  return (
    <>
      <header className="navbar">
        <NavLink className="brand" to="/">Series</NavLink>
        <nav>
          <NavLink to="/">Inicio</NavLink>
          {estaAutenticado ? (
            <>
              <NavLink to="/series/nueva">Nueva serie</NavLink>
              <button className="link-button" onClick={logout}>Salir</button>
            </>
          ) : (
            <>
              <NavLink to="/login">Ingresar</NavLink>
              <NavLink to="/registro">Registro</NavLink>
            </>
          )}
        </nav>
      </header>
      <main className="container">
        <Outlet />
      </main>
    </>
  );
}
