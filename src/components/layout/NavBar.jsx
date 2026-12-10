import { NavLink } from "react-router-dom"


function NavBar() {


    return (


        <nav>
            <span>Amigo Invisible Club</span>
            <ul>
                <li>
                    <NavLink to="/" className={({ isActive }) => isActive ? "nav-link selected" : "nav-link"}>
                        Home

                    </NavLink>
                </li>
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