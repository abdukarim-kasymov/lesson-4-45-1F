import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import MainPage from "../../pages/MainPage/MainPage";
import Layout from "../layout/Layout";
import CategoryPage from "../../pages/CategoryPage/CategoryPage";
import CartPage from "../../pages/CartPage/CartPage";
import DetailsPage from "../../pages/DetailsPage/DetailsPage";

const router = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        children: [
            {
                index: true,
                element: <MainPage />,
            },
            {
                path: "/category/:category",
                element: <CategoryPage />,
            },
            {
                path: "/cart",
                element: <CartPage />,
            },
            {
                path: "/details/:id",
                element: <DetailsPage />,
            },
        ],
    },
]);

export const AppRouter = () => {
    return <RouterProvider router={router} />;
};
