import { createHashRouter, Navigate } from "react-router-dom";

import Home from "@/pages/Home";
import NotFound from "@/pages/NotFound";
import AiList from "@/pages/Home/AiList";

const router = createHashRouter([
  {
    path: "/",
    element: <Navigate to="/home" />,
    errorElement: <NotFound />,
  },
  {
    path: "/home",
    element: <Home />,
    children: [
      {
        path: "",
        element: <Navigate to="aiList" />,
      },
      {
        path: "aiList",
        element: <AiList />,
      },
    ],
  },
]);

export default router;
