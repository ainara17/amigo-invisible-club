import { createBrowserRouter } from "react-router-dom";
import HomePage from "./pages/HomePage";
import DrawPage from "./pages/DrawPage";
import ProductsPage from "./pages/ProductsPage";
import ResultsPage from "./pages/ResultsPage";


const router = createBrowserRouter([
    {
        path: "/",
        element: <HomePage />,

    }, 
    {
        path: "/draw",
        element: <DrawPage />,
    },
    {
        path: "/results",
        element: <ResultsPage />,
    },
    {
        path: "/products",
        element: <ProductsPage />
    }
]);
export default router;