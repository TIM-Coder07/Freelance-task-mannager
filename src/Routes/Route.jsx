import { createBrowserRouter } from "react-router";
import Home from "../Pages/Home";
import WebDesign from "../Pages/WebDesign";
import HomeLayout from "../LayOuts/HomeLayout";
import AuthLayout from "../LayOuts/AuthLayout";
import LoginPage from "../Pages/LoginPage";

const router = createBrowserRouter([
  {
    path: "/",
    Component: HomeLayout,
    children: [
      {
        path: "/",
        Component: Home,
      },
      {
        path: "/web-design",
        Component: WebDesign,
        loader: () => fetch("/public/defaultData.json"),
      },
    ],
  },
  {
    path: "/auth",
    Component: AuthLayout,
    children: [
      {
        path: "loginPage",
        Component: LoginPage,
      },
    ],
  },
]);

export default router;
