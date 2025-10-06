import React from "react";
import { NavLink } from "react-router-dom";

const Header : React.FC = () => {
    return(
        <nav className="navbar navbar-expand-lg text-bg-info mb-4">
            <div className="container-fluid">
                <a className="navbar-brand" href="#">Navbar</a>
                <ul className="navbar-nav me-auto mb-lg-0">
                    <li className="nav-item mx-2">
                        <NavLink to="/" className={({isActive}) => (isActive? "activee" : "inactivee")}>Read</NavLink>
                    </li>
                    <li className="nav-item mx-2">
                        <NavLink to="/AddPage" className={({isActive}) => (isActive? "activee" : "inactivee")}>AddPage</NavLink>
                    </li>
                </ul>
            </div>
        </nav>
    );
};
export default Header;