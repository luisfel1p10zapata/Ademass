import "./Header.css";
import logo from "../assets/logo.png";
import { NavLink } from "react-router-dom";

function Header() {
    return (
        <>
            <header className="header">
                <div className="container">

                    <div className="logo">
                        <img src={logo} alt="Logo" />
                    </div>

                    <nav>
                        <NavLink
                            to="/"
                            end
                            className={({ isActive }) => isActive ? "active" : ""}
                        >
                            Inicio
                        </NavLink>

                        <NavLink
                            to="/info"
                            className={({ isActive }) => isActive ? "active" : ""}
                        >
                            Info
                        </NavLink>

                        <NavLink
                            to="/developers"
                            className={({ isActive }) => isActive ? "active" : ""}
                        >
                            Developers
                        </NavLink>

                        <NavLink
                            to="/articulos"
                            className={({ isActive }) =>
                                isActive ? "btn-campus active" : "btn-campus"
                            }
                        >
                            Artículos
                        </NavLink>
                    </nav>

                </div>
            </header>
        </>
    );
}

export default Header;