import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  Outlet,
} from "react-router-dom";
import Home from "./components/Home.jsx";
import About from "./components/About.jsx";
import Contact from "./components/Contact.jsx";
import "./index.css";

// Базове лейаут-меню з NavLink (активні посилання підсвічуються класом)
function Layout() {
  const linkClass = ({ isActive }) =>
    `px-3 py-2 rounded ${isActive ? "active-link" : "inactive-link"}`;

  return (
    <>
      <header>
        <nav className="nav">
          <NavLink to="/" className={linkClass} end>
            Home
          </NavLink>
          <NavLink to="/about" className={linkClass}>
            About
          </NavLink>
          <NavLink to="/contact" className={linkClass}>
            Contact
          </NavLink>
        </nav>
      </header>
      <main className="container">
        <Outlet />
      </main>
      <footer className="footer">
        © {new Date().getFullYear()} My Router App
      </footer>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Вкладені маршрути через Outlet */}
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          {/* 404 */}
          <Route path="*" element={<h1>Сторінку не знайдено (404)</h1>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
