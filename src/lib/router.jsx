import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/Home";
import Posts from "../pages/posts";
import Details from "../pages/details";

const router = createBrowserRouter([
  {
    path: "",
    element: <Home />
  },
  {
    path: "/home",
    element: <Home />
  },
  {
    path: "/posts",
    element: <Posts />
  },
  {
    path: "/posts/:id",
    element: <Details />
  }
])

export default router;