import { createBrowserRouter } from "react-router-dom";
import {HomePage, DrawPage, ProductsPage, ResultsPage} from "./pages/index.jsx";
import MainLayout from "./layouts/MainLayout/MainLayout.jsx";


const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout />,
        children: [
            {
                index: true,
                element: <HomePage />
            },
            {
                path: "draw",
                element: <DrawPage />,
            },
            {
                path: "results",
                element: <ResultsPage />,
            },
            {
                path: "products",
                element: <ProductsPage />
            }
        ]

    },
]);
export default router;