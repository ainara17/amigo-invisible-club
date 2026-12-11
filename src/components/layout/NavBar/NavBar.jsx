import { Link, NavLink } from "react-router-dom";
import styles from "./NavBar.module.css";

function NavBar() {

    return (
        <header className={styles.navbar}>

            <nav className={styles.container}>

                <Link to="/" className={styles.brand}>
                    <span className={styles.brandName}>
                        Amigo Invisible
                    </span>

                    <span className={styles.brandScript}>
                        Club
                    </span>
                </Link>

                <ul className={styles.navList}>

                    <li>
                        <NavLink to="/products" className={({ isActive }) => isActive ? styles.navLink + " " + styles.selected : styles.navLink}>
                            Gift ideas
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/results" className={({ isActive }) => isActive ? styles.navLink + " " + styles.selected : styles.navLink}>
                            Results
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/draw" className={styles.cta}>
                            Organize a draw
                        </NavLink>
                    </li>

                </ul>

            </nav>

        </header>
    )
}

export default NavBar;