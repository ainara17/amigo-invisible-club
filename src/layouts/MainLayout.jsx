import { Outlet } from "react-router-dom";
function MainLayout() {


    return (
        <>
            <header>
                <p>Navbar</p>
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