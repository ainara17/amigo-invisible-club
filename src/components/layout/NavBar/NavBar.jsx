import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import styles from "./NavBar.module.css";

function NavBar() {

    const [isScrolled, setIsScrolled] = useState(false);

    const location = useLocation();
    const isHome = location.pathname === "/";


    //============== Detect page scroll =================//

    useEffect(() => {

        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        handleScroll();

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };

    }, [location.pathname]);


    //============== Navbar background =================//

    const showBackground = !isHome || isScrolled;


    return (
        <header
            className={
                showBackground
                    ? styles.navbar + " " + styles.scrolled
                    : styles.navbar
            }
        >

            <nav className={styles.container}>

                {/*============== Brand =================*/}

                <Link to="/" className={styles.brand}>

                    <span className={styles.brandName}>
                        Amigo Invisible
                    </span>

                    <span className={styles.brandScript}>
                        Club
                    </span>

                </Link>


                {/*============== Navigation =================*/}

                <ul className={styles.navList}>

                    <li>
                        <NavLink
                            to="/products"
                            className={({ isActive }) =>
                                isActive
                                    ? styles.navLink + " " + styles.selected
                                    : styles.navLink
                            }
                        >
                            Gift ideas
                        </NavLink>
                    </li>

                    <li>
                        <NavLink
                            to="/results"
                            className={({ isActive }) =>
                                isActive
                                    ? styles.navLink + " " + styles.selected
                                    : styles.navLink
                            }
                        >
                            Results
                        </NavLink>
                    </li>

                    <li>
                        <NavLink
                            to="/draw"
                            className={styles.cta}
                        >
                            Organize a draw
                        </NavLink>
                    </li>

                </ul>

            </nav>

        </header>
    );
}

export default NavBar;