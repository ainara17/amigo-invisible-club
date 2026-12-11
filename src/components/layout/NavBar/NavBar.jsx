import { NavLink } from "react-router-dom"


function NavBar() {


    return (

        <nav>
            <NavLink to="/">
                Amigo Invisible Club
            </NavLink>
            <ul>
                <li>
                    <NavLink to="/products" className={({ isActive }) => isActive ? "nav-link selected" : "nav-link"}>
                        Gift ideas

                    </NavLink>
                </li>
                <li>
                    <NavLink to="/draw" className={({ isActive }) => isActive ? "nav-link selected" : "nav-link"}>
                        Organize a draw

                    </NavLink>
                </li>
                <li>
                    <NavLink to="/results" className={({ isActive }) => isActive ? "nav-link selected" : "nav-link"}>
                        Results
                    </NavLink>

                </li>
            </ul>
        </nav>
    )
}

export default NavBar