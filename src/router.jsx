import { createBrowserRouter } from "react-router-dom";
import HomePage from "./pages/HomePage";
import DrawPage from "./pages/DrawPage";
import ProductPage from "./pages/ProductPage";
import ResultPage from "./pages/ResultPage";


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
        element: <ResultPage />,
    },
    {
        path: "/products",
        element: <ProductPage />
    }
]);
export default router;