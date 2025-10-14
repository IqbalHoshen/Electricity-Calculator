import { createBrowserRouter } from "react-router-dom";
import Root from "../Root";
import Home from "../components/Home";
import Calculator from "../components/Calculator";
import Login from "../auth/Login";
import Register from "../auth/Register";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "electricityBill",
        Component: Calculator,
      },
      {
        path: "login",
        Component: Login,
      },
      {
        path: "register",
        Component: Register,
      },
    ],
  },
]);

export default router;
