import React from "react";
import { Link } from "react-router-dom";
import "./App.css";

const Navbar = () => {
    return (
        <nav className="nav" role="navigation" aria-label="Navigation principale">
            <ul>
                <li>
                    <Link to="/">À Propos & Compétences</Link>
                </li>
                <li>
                    <Link to="/projets-objectifs">Projets & Objectifs</Link>
                </li>
                <li>
                    <Link to="/contact-jeu">Contact</Link>
                </li>
            </ul>
        </nav>
    );
};

export default Navbar;