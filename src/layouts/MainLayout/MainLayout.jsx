import { Outlet } from "react-router-dom";
import NavBar from "../../components/layout/NavBar/NavBar";
import Footer from "../../components/layout/Footer/Footer";
import styles from "./MainLayout.module.css";


function MainLayout() {


    return (
        <div className={styles.layout}>
            <header>
                <NavBar />

            </header>

            <main className={styles.main}>
                <Outlet />
            </main>

            <Footer />

        </div>
    )
}

export default MainLayout