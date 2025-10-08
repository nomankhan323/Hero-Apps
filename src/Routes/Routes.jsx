
import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Home from "../pages/Home";
import AllApps from "../pages/AllApps";
import AppDetails from "../pages/AppDetails";
import Installation from "../pages/Installation";
import Error404 from "../pages/Error404";



export const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        errorElement: <Error404 />,
        children: [
            {
                path: "/",
                element: <Home />
            },
            {
                path: "/apps",
                element: <AllApps />,
            },
            {
                path: "/app/:id",
                element: <AppDetails />,
            },
            {
                path: "/installation",
                element: <Installation />,
            },
        ],
    },
]);