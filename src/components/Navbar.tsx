// src/components/Navbar.tsx
import { NavLink } from "react-router-dom";
const linkClass = ({ isActive }: { isActive: boolean }) =>
    `nav-link ${isActive ? "active fw-bold text-danger" : ""}`;
export function Navbar() {
    return (
        <nav className="navbar navbar-expand-lg bg-light rounded-3 px-3 mb-4">
            <NavLink className="navbar-brand fw-bold text-danger" to="/">
                UTP Cursos
            </NavLink>
            <div className="navbar-nav">
                <NavLink className={linkClass} to="/">Inicio</NavLink>
                <NavLink className={linkClass} to="/cursos">Cursos</NavLink>
                <NavLink className={linkClass} to="/nosotros">Nosotros</NavLink>
                <NavLink className={linkClass} to="/contacto">Contacto</NavLink>
            </div>
        </nav>
    );
}