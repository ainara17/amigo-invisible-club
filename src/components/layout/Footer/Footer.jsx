import { Link } from "react-router-dom";
import styles from "./Footer.module.css";

function Footer() {

    return (
        <footer className={styles.footer}>

            <div className={styles.container}>

                <div className={styles.brand}>

                    <Link to="/">
                        <span className={styles.brandName}>
                            Amigo Invisible
                        </span>

                        <span className={styles.brandScript}>
                            Club
                        </span>
                    </Link>

                    <p className={styles.slogan}>
                        One draw, one secret, one surprise.
                    </p>

                    <p className={styles.description}>
                        Make Christmas gifting easier, more fun
                        and a little more magical.
                    </p>

                </div>

                <nav className={styles.section} aria-label="Footer navigation">

                    <h4 className={styles.sectionTitle}>
                        Quick links
                    </h4>

                    <ul className={styles.navList}>
                        <li>
                            <Link to="/" className={styles.navLink}>
                                Home
                            </Link>
                        </li>

                        <li>
                            <Link to="/draw" className={styles.navLink}>
                                Organize a draw
                            </Link>
                        </li>

                        <li>
                            <Link to="/results" className={styles.navLink}>
                                Results
                            </Link>
                        </li>

                        <li>
                            <Link to="/products" className={styles.navLink}>
                                Gift ideas
                            </Link>
                        </li>
                    </ul>

                </nav>


                <div className={styles.section}>

                    <h4 className={styles.sectionTitle}>
                        About the project
                    </h4>

                    <p className={styles.description}>
                        A Christmas project built with React
                        to bring people together through gifting.
                    </p>

                    <p className={styles.description}>
                        Designed and developed by Ainara Uranga.
                    </p>

                </div>

            </div>

            <div className={styles.bottom}>

                <p>
                    © {new Date().getFullYear()} Amigo Invisible Club · Made with love and Christmas spirit.</p>

            </div>

        </footer>
    )
}

export default Footer;