import { Outlet } from "react-router-dom";
import NavBar from "../components/layout/NavBar";
import Footer from "../components/layout/Footer";


function MainLayout() {


    return (
        <>
            <header>
                <NavBar />

            </header>

            <main>
                <Outlet />
            </main>

            <Footer />
                
        </>
    )
}

export default MainLayout