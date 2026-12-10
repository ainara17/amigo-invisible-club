import { Outlet } from "react-router-dom";
import NavBar from "../components/layout/NavBar";


function MainLayout() {


    return (
        <>
            <header>
                <NavBar />

            </header>

            <main>
                <Outlet />
            </main>

            <footer>
                <p>Footer</p>
            </footer>
        </>
    )
}

export default MainLayout